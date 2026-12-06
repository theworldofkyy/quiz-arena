import { accountApi, ArenaAccount } from "./accounts.js";
export { ArenaAccount };
import arena, { GameRoom } from "./arena-multiplayer.js";
export { GameRoom };

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.startsWith("/account-api/")) return accountApi(request, env);
    if (url.pathname.startsWith("/arena-api/")) return arena.fetch(request, {ROOMS: env.ARENA_ROOMS, ASSETS: env.ASSETS});

    if (!url.pathname.startsWith("/api/")) {
      return env.ASSETS.fetch(request);
    }

    const json = (data, status = 200) =>
      Response.json(data, { status });

    if (
      url.pathname === "/api/create" &&
      request.method === "POST"
    ) {
      const settings = await request.json()
        .catch(() => null);

      if (!settings) {
        return json({ error: "Invalid settings" }, 400);
      }

      for (let i = 0; i < 10; i++) {
        const code = String(
          100000 +
          crypto.getRandomValues(
            new Uint32Array(1)
          )[0] % 900000
        );

        const id = env.ROOMS.idFromName(code);
        const room = env.ROOMS.get(id);

        const response = await room.fetch(
          "https://room/create",
          {
            method: "POST",
            body: JSON.stringify({
              code,
              settings
            })
          }
        );

        if (response.status !== 409) {
          return response;
        }
      }

      return json({
        error: "Unable to create room"
      }, 503);
    }

    const match = url.pathname.match(
      /^\/api\/room\/(\d{6})\/(join|state|start)$/
    );

    if (!match) {
      return json({ error: "Not found" }, 404);
    }

    const [, code, action] = match;
    const id = env.ROOMS.idFromName(code);
    const room = env.ROOMS.get(id);

    return room.fetch(
      new Request(
        "https://room/" + action,
        request
      )
    );
  }
};

export class QuizRoom {
  constructor(ctx, env) {
    this.ctx = ctx;
    this.env = env;
  }

  async fetch(request) {
    const path = new URL(request.url).pathname;

    const json = (data, status = 200) =>
      Response.json(data, { status });

    const body = request.method === "POST"
      ? await request.json().catch(() => null)
      : null;

    return this.ctx.storage.transaction(
      async txn => {
        let game = await txn.get("game");

        if (
          path === "/create" &&
          request.method === "POST"
        ) {
          if (game) {
            return json({
              error: "Room already exists"
            }, 409);
          }

          if (!body) {
            return json({
              error: "Invalid request"
            }, 400);
          }

          game = {
            code: body.code,
            hostToken: crypto.randomUUID(),
            settings: body.settings,
            players: [],
            status: "waiting",
            createdAt: Date.now()
          };

          await txn.put("game", game);

          return json({
            success: true,
            code: game.code,
            hostToken: game.hostToken
          });
        }

        if (!game) {
          return json({
            error: "Game not found"
          }, 404);
        }

        if (
          path === "/join" &&
          request.method === "POST"
        ) {
          if (game.status !== "waiting") {
            return json({
              error: "Game already started"
            }, 409);
          }

          if (game.players.length >= 60) {
            return json({
              error: "Game is full"
            }, 409);
          }

          const name = String(
            body?.name || ""
          ).trim().slice(0, 20);

          if (!name) {
            return json({
              error: "Enter a player name"
            }, 400);
          }

          const player = {
            id: crypto.randomUUID(),
            name,
            score: 0
          };

          game.players.push(player);
          await txn.put("game", game);

          return json({
            success: true,
            player
          });
        }

        if (
          path === "/state" &&
          request.method === "GET"
        ) {
          return json({
            code: game.code,
            settings: game.settings,
            status: game.status,
            players: game.players.map(p => ({
              name: p.name,
              score: p.score
            }))
          });
        }

        if (
          path === "/start" &&
          request.method === "POST"
        ) {
          if (
            body?.hostToken !== game.hostToken
          ) {
            return json({
              error: "Unauthorized"
            }, 403);
          }

          if (game.status !== "waiting") {
            return json({
              error: "Game already started"
            }, 409);
          }

          if (game.players.length < 1) {
            return json({
              error: "Waiting for players"
            }, 400);
          }

          game.status = "playing";
          game.startedAt = Date.now();

          await txn.put("game", game);

          return json({
            success: true,
            status: game.status
          });
        }

        return json({
          error: "Invalid action"
        }, 400);
      }
    );
  }
}
