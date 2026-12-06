
const EnglishQuizzes = (() => {
  const categories = {
    animals: "🐘 Animals and Nature",
    colours: "🌈 Colours and Shapes",
    spelling: "🔤 English Spelling",
    maths: "➕ Fun Mathematics",
    knowledge: "🌍 General Knowledge",
    science: "🚀 Science and Space",
    logic: "🧩 Riddles and Logic",
    mixed: "🏆 Mixed Knowledge"
  };

  const banks = {
    animals: [
      [4,"Which animal has a long trunk?",["Lion","Elephant","Tiger","Bear"],1],
      [4,"Which animal says moo?",["Cow","Dog","Cat","Duck"],0],
      [4,"Which animal has a long neck?",["Zebra","Horse","Giraffe","Rabbit"],2],
      [4,"Which animal has eight legs?",["Ant","Bee","Butterfly","Spider"],3],
      [4,"What does a caterpillar become?",["Butterfly","Fish","Frog","Bird"],0],
      [7,"Which animal is a mammal?",["Shark","Dolphin","Octopus","Trout"],1],
      [7,"What do bees collect from flowers?",["Sand","Salt","Nectar","Soil"],2],
      [7,"Which bird cannot fly?",["Eagle","Parrot","Sparrow","Penguin"],3],
      [10,"Which animal is an amphibian?",["Frog","Snake","Whale","Eagle"],0],
      [10,"What is the largest living animal?",["Elephant","Blue whale","Giraffe","Shark"],1]
    ],

    colours: [
      [4,"What colour is a ripe banana?",["Blue","Purple","Yellow","Black"],2],
      [4,"How many sides does a triangle have?",["2","3","4","5"],1],
      [4,"Which shape has no corners?",["Square","Triangle","Rectangle","Circle"],3],
      [4,"What colour is fresh grass usually?",["Green","Pink","Orange","Purple"],0],
      [4,"How many sides does a square have?",["3","4","5","6"],1],
      [7,"Which shape has six sides?",["Pentagon","Triangle","Hexagon","Octagon"],2],
      [7,"What colour do red and yellow paint make?",["Green","Blue","Purple","Orange"],3],
      [7,"How many corners does a rectangle have?",["4","5","6","8"],0],
      [10,"How many faces does a cube have?",["4","6","8","12"],1],
      [10,"Which shape has eight sides?",["Hexagon","Pentagon","Octagon","Triangle"],2]
    ],

    spelling: [
      [4,"Which word is spelled correctly?",["Kat","Catt","Cat","Cet"],2],
      [4,"Which word rhymes with sun?",["Moon","Fun","Star","Sky"],1],
      [4,"Complete the word: D_G",["A","E","I","O"],3],
      [4,"Which word begins with B?",["Ball","Apple","Cat","Dog"],0],
      [4,"What is the opposite of hot?",["Warm","Cold","Fast","Tall"],1],
      [7,"Which spelling is correct?",["Elefant","Elephent","Elephant","Elephunt"],2],
      [7,"What is the plural of child?",["Childs","Childes","Childrens","Children"],3],
      [7,"Which word means the opposite of happy?",["Sad","Glad","Excited","Joyful"],0],
      [10,"Which spelling is correct?",["Necesary","Necessary","Neccessary","Necessery"],1],
      [10,"What is the past tense of teach?",["Teached","Teaching","Taught","Teach"],2]
    ],

    knowledge: [
      [4,"How many days are in a week?",["5","6","7","8"],2],
      [4,"What do we use to tell the time?",["Spoon","Clock","Chair","Pencil"],1],
      [4,"Which season usually brings snow in Canada?",["Summer","Spring","Autumn","Winter"],3],
      [4,"Who helps us when we are sick?",["Doctor","Pilot","Painter","Baker"],0],
      [7,"How many months are in a year?",["10","12","14","16"],1],
      [7,"Which country has a maple leaf on its flag?",["France","Japan","Canada","Italy"],2],
      [7,"Which is the largest ocean?",["Atlantic","Indian","Arctic","Pacific"],3],
      [10,"What is the capital of Canada?",["Ottawa","Toronto","Vancouver","Montreal"],0],
      [10,"How many continents are in the common seven-continent model?",["5","7","8","9"],1],
      [10,"Which country is home to the ancient pyramids of Giza?",["Greece","India","Egypt","Mexico"],2]
    ],

    science: [
      [4,"What gives Earth daylight?",["Moon","Clouds","Sun","Stars"],2],
      [4,"What do humans breathe to survive?",["Sand","Air","Soil","Juice"],1],
      [4,"What does water become when it freezes?",["Steam","Rain","Snowflakes only","Ice"],3],
      [4,"Which body part helps us hear?",["Ears","Eyes","Nose","Hands"],0],
      [7,"Which planet do we live on?",["Mars","Earth","Venus","Jupiter"],1],
      [7,"Which planet is called the Red Planet?",["Earth","Saturn","Mars","Neptune"],2],
      [7,"What force pulls objects toward Earth?",["Light","Sound","Heat","Gravity"],3],
      [10,"Which planet is the largest?",["Jupiter","Mars","Earth","Venus"],0],
      [10,"What gas do plants absorb during photosynthesis?",["Helium","Carbon dioxide","Hydrogen","Neon"],1],
      [10,"What is the centre of an atom called?",["Electron","Cell","Nucleus","Molecule"],2]
    ],

    logic: [
      [4,"What comes next: 1, 2, 3, 4?",["6","7","5","8"],2],
      [4,"Which does not belong?",["Apple","Chair","Banana","Mango"],1],
      [4,"What comes next: red, blue, red, blue?",["Green","Yellow","Purple","Red"],3],
      [4,"Which is the smallest number?",["1","5","8","10"],0],
      [7,"What has hands but cannot clap?",["Robot","Clock","Monkey","Child"],1],
      [7,"What comes next: 2, 4, 6, 8?",["9","12","10","14"],2],
      [7,"What has teeth but cannot bite?",["Lion","Dog","Shark","Comb"],3],
      [10,"What comes next: 3, 6, 12, 24?",["48","36","30","42"],0],
      [10,"What has keys but opens no locks?",["Door","Piano","Chest","Safe"],1],
      [10,"What comes next: 1, 4, 9, 16?",["20","24","25","32"],2]
    ]
  };

  banks.animals.push(...[[4,"Which animal lays eggs?",["Hen","Cow","Dog","Cat"],0],[4,"Which animal hops and has long ears?",["Rabbit","Horse","Fish","Duck"],0],[4,"Where do fish live?",["Water","Trees","Clouds","Sand"],0],[4,"Which animal has black and white stripes?",["Zebra","Lion","Bear","Pig"],0],[4,"Which animal gives us wool?",["Sheep","Duck","Cat","Horse"],0],[4,"Which animal has a shell?",["Turtle","Tiger","Monkey","Goat"],0],[7,"What is a baby frog called?",["Tadpole","Cub","Calf","Chick"],0],[7,"Which animal is a reptile?",["Crocodile","Dolphin","Rabbit","Eagle"],0],[7,"What do pandas mainly eat?",["Bamboo","Fish","Grass seeds","Meat"],0],[7,"Which animal builds dams?",["Beaver","Fox","Deer","Owl"],0],[7,"Which animal uses echolocation?",["Bat","Horse","Chicken","Sheep"],0],[10,"What is an animal that eats only plants called?",["Herbivore","Carnivore","Omnivore","Predator"],0],[10,"Which group includes spiders?",["Arachnids","Insects","Mammals","Birds"],0],[10,"What do fish use to breathe underwater?",["Gills","Wings","Fins","Scales"],0]]);
  banks.colours.push(...[[4,"What colour is a typical strawberry?",["Red","Blue","Black","Green"],0],[4,"Which shape looks like an egg?",["Oval","Square","Triangle","Star"],0],[4,"What colour is a clear daytime sky?",["Blue","Brown","Pink","Black"],0],[4,"Which shape has three corners?",["Triangle","Circle","Oval","Square"],0],[4,"What colour is snow usually?",["White","Red","Green","Orange"],0],[4,"Which shape is a typical coin?",["Circle","Triangle","Square","Star"],0],[7,"How many sides does a pentagon have?",["5","4","6","8"],0],[7,"What colour do blue and yellow paint usually make?",["Green","Red","Orange","Pink"],0],[7,"Which solid shape resembles a ball?",["Sphere","Cube","Cone","Cylinder"],0],[7,"Which solid resembles a soup can?",["Cylinder","Sphere","Pyramid","Cube"],0],[10,"How many edges does a cube have?",["12","6","8","10"],0],[10,"How many degrees are in a right angle?",["90","45","180","360"],0],[10,"How many sides does a decagon have?",["10","8","12","6"],0]]);
  banks.spelling.push(...[[4,"Which word rhymes with cat?",["Hat","Dog","Sun","Tree"],0],[4,"Which letter begins the word fish?",["F","S","T","P"],0],[4,"Complete the word: B_LL (a round toy)",["A","E","I","U"],0],[4,"What is the opposite of big?",["Small","Tall","Wide","Long"],0],[4,"Which word is spelled correctly?",["Dog","Dogg","Dug","Dg"],0],[4,"Which word begins with M?",["Moon","Sun","Star","Cloud"],0],[7,"What is the plural of mouse?",["Mice","Mouses","Mouse","Mices"],0],[7,"Which word is a verb?",["Jump","Blue","Chair","Soft"],0],[7,"Which spelling is correct?",["Beautiful","Beutiful","Beautifull","Butiful"],0],[7,"What is the past tense of go?",["Went","Goed","Gone","Going"],0],[10,"Which word is a synonym for enormous?",["Huge","Tiny","Quiet","Slow"],0],[10,"Which spelling is correct?",["Environment","Enviroment","Environmant","Envirenment"],0],[10,"Which word is an adverb?",["Quickly","Quick","Runner","Run"],0]]);
  banks.knowledge.push(...[[4,"How many wheels does a bicycle have?",["2","3","4","6"],0],[4,"What do we wear on our feet?",["Shoes","Gloves","Hats","Scarves"],0],[4,"Which meal is usually eaten in the morning?",["Breakfast","Dinner","Supper","Dessert"],0],[4,"What do we use to write on paper?",["Pencil","Plate","Shoe","Cup"],0],[4,"Which vehicle flies?",["Airplane","Bus","Train","Bicycle"],0],[4,"How many fingers are on one typical hand?",["5","3","6","8"],0],[7,"How many hours are in a day?",["24","12","30","60"],0],[7,"Which instrument has black and white keys?",["Piano","Drum","Flute","Trumpet"],0],[7,"Which direction is opposite north?",["South","East","West","Up"],0],[7,"How many minutes are in an hour?",["60","30","100","24"],0],[10,"Which continent contains Canada?",["North America","Europe","Asia","Africa"],0],[10,"Which language is mainly spoken in Brazil?",["Portuguese","French","German","Italian"],0],[10,"Which ocean lies between Africa and Australia?",["Indian","Atlantic","Arctic","Southern"],0]]);
  banks.science.push(...[[4,"Which body part helps us see?",["Eyes","Ears","Feet","Hands"],0],[4,"What do plants need to grow?",["Water","Plastic","Glass","Metal"],0],[4,"What falls from clouds on a rainy day?",["Water","Sand","Leaves","Stones"],0],[4,"Which object gives light?",["Lamp","Pillow","Shoe","Book"],0],[4,"Which is a source of heat?",["Sun","Ice cube","Snow","Freezer"],0],[4,"What do we use to smell?",["Nose","Ear","Hand","Foot"],0],[7,"Which star is closest to Earth?",["Sun","Sirius","Polaris","Vega"],0],[7,"What is water vapour changing into liquid called?",["Condensation","Melting","Freezing","Burning"],0],[7,"Which organ pumps blood?",["Heart","Lung","Brain","Stomach"],0],[7,"Which planet is famous for its bright rings?",["Saturn","Mars","Mercury","Earth"],0],[10,"What is the chemical symbol for oxygen?",["O","H","C","N"],0],[10,"What type of energy comes from moving air?",["Wind energy","Solar energy","Geothermal energy","Chemical energy"],0],[10,"Which part of a plant absorbs most water?",["Roots","Flowers","Fruit","Seeds"],0]]);
  banks.logic.push(...[[4,"What comes next: 5, 6, 7?",["8","9","4","10"],0],[4,"Which is different?",["Shoe","Cat","Dog","Rabbit"],0],[4,"What comes next: A, B, C?",["D","E","F","G"],0],[4,"Which number is largest?",["9","2","4","6"],0],[4,"What comes next: circle, square, circle?",["Square","Triangle","Star","Oval"],0],[4,"Which is usually heavier?",["Elephant","Feather","Leaf","Pencil"],0],[7,"What comes next: 5, 10, 15?",["20","25","16","30"],0],[7,"What has a neck but no head?",["Bottle","Giraffe","Person","Bird"],0],[7,"Which number is even?",["14","9","11","17"],0],[7,"What comes next: 20, 18, 16?",["14","15","12","10"],0],[10,"What comes next: 2, 6, 18?",["54","36","24","48"],0],[10,"If all roses are flowers, what must a rose be?",["Flower","Tree","Animal","Stone"],0],[10,"What comes next: 1, 1, 2, 3, 5?",["8","7","9","10"],0]]);

  banks.animals.push(...[[4,"What sound does a lion make?",["roars","trumpets","neighs","moos"],0],[4,"What sound does a elephant make?",["trumpets","roars","neighs","moos"],0],[4,"What sound does a horse make?",["neighs","roars","trumpets","moos"],0],[4,"What sound does a cow make?",["moos","roars","trumpets","neighs"],0],[4,"What sound does a dog make?",["barks","roars","trumpets","neighs"],0],[4,"What sound does a cat make?",["meows","roars","trumpets","neighs"],0],[4,"What sound does a duck make?",["quacks","roars","trumpets","neighs"],0],[4,"What sound does a frog make?",["croaks","roars","trumpets","neighs"],0],[4,"What sound does a snake make?",["hisses","roars","trumpets","neighs"],0],[4,"What sound does a owl make?",["hoots","roars","trumpets","neighs"],0],[4,"What sound does a bee make?",["buzzes","roars","trumpets","neighs"],0],[4,"What sound does a rooster make?",["crows","roars","trumpets","neighs"],0],[7,"Which habitat is typical for a polar bear?",["Arctic","desert","coral reef","tropical rainforest"],0],[7,"Which habitat is typical for a camel?",["desert","Arctic","coral reef","tropical rainforest"],0],[7,"Which habitat is typical for a clownfish?",["coral reef","Arctic","desert","tropical rainforest"],0],[7,"Which habitat is typical for a orangutan?",["tropical rainforest","Arctic","desert","coral reef"],0],[7,"Which habitat is typical for a beaver?",["freshwater streams","Arctic","desert","coral reef"],0],[7,"Which habitat is typical for a mole?",["underground tunnels","Arctic","desert","coral reef"],0],[7,"Which habitat is typical for a octopus?",["ocean","Arctic","desert","coral reef"],0],[7,"Which habitat is typical for a mountain goat?",["rocky mountains","Arctic","desert","coral reef"],0],[7,"Which habitat is typical for a earthworm?",["moist soil","Arctic","desert","coral reef"],0],[7,"Which habitat is typical for a hippopotamus?",["African rivers","Arctic","desert","coral reef"],0],[7,"Which habitat is typical for a koala?",["eucalyptus woodland","Arctic","desert","coral reef"],0],[7,"Which habitat is typical for a meerkat?",["dry grassland","Arctic","desert","coral reef"],0],[7,"Which animal group does the otter belong to?",["mammal","bird","reptile","amphibian"],0],[7,"Which animal group does the seal belong to?",["mammal","bird","reptile","amphibian"],0],[7,"Which animal group does the whale belong to?",["mammal","bird","reptile","amphibian"],0],[7,"Which animal group does the bat belong to?",["mammal","bird","reptile","amphibian"],0],[7,"Which animal group does the rabbit belong to?",["mammal","bird","reptile","amphibian"],0],[7,"Which animal group does the elephant belong to?",["mammal","bird","reptile","amphibian"],0],[7,"Which animal group does the giraffe belong to?",["mammal","bird","reptile","amphibian"],0],[7,"Which animal group does the zebra belong to?",["mammal","bird","reptile","amphibian"],0],[7,"Which animal group does the tiger belong to?",["mammal","bird","reptile","amphibian"],0],[7,"Which animal group does the leopard belong to?",["mammal","bird","reptile","amphibian"],0],[7,"Which animal group does the cheetah belong to?",["mammal","bird","reptile","amphibian"],0],[7,"Which animal group does the dolphin belong to?",["mammal","bird","reptile","amphibian"],0],[7,"Which animal group does the porcupine belong to?",["mammal","bird","reptile","amphibian"],0],[7,"Which animal group does the hedgehog belong to?",["mammal","bird","reptile","amphibian"],0],[7,"Which animal group does the squirrel belong to?",["mammal","bird","reptile","amphibian"],0],[7,"Which animal group does the raccoon belong to?",["mammal","bird","reptile","amphibian"],0],[7,"Which animal group does the wolf belong to?",["mammal","bird","reptile","amphibian"],0],[7,"Which animal group does the fox belong to?",["mammal","bird","reptile","amphibian"],0],[7,"Which animal group does the bear belong to?",["mammal","bird","reptile","amphibian"],0],[7,"Which animal group does the moose belong to?",["mammal","bird","reptile","amphibian"],0],[7,"Which animal group does the deer belong to?",["mammal","bird","reptile","amphibian"],0],[7,"Which animal group does the camel belong to?",["mammal","bird","reptile","amphibian"],0],[7,"Which animal group does the llama belong to?",["mammal","bird","reptile","amphibian"],0],[7,"Which animal group does the alpaca belong to?",["mammal","bird","reptile","amphibian"],0],[7,"Which animal group does the kangaroo belong to?",["mammal","bird","reptile","amphibian"],0],[7,"Which animal group does the koala belong to?",["mammal","bird","reptile","amphibian"],0],[7,"Which animal group does the wombat belong to?",["mammal","bird","reptile","amphibian"],0],[7,"Which animal group does the platypus belong to?",["mammal","bird","reptile","amphibian"],0],[7,"Which animal group does the armadillo belong to?",["mammal","bird","reptile","amphibian"],0],[7,"Which animal group does the sloth belong to?",["mammal","bird","reptile","amphibian"],0],[7,"Which animal group does the eagle belong to?",["bird","mammal","reptile","amphibian"],0],[7,"Which animal group does the sparrow belong to?",["bird","mammal","reptile","amphibian"],0],[7,"Which animal group does the robin belong to?",["bird","mammal","reptile","amphibian"],0],[7,"Which animal group does the penguin belong to?",["bird","mammal","reptile","amphibian"],0],[7,"Which animal group does the ostrich belong to?",["bird","mammal","reptile","amphibian"],0],[7,"Which animal group does the emu belong to?",["bird","mammal","reptile","amphibian"],0],[7,"Which animal group does the flamingo belong to?",["bird","mammal","reptile","amphibian"],0],[7,"Which animal group does the pelican belong to?",["bird","mammal","reptile","amphibian"],0],[7,"Which animal group does the swan belong to?",["bird","mammal","reptile","amphibian"],0],[7,"Which animal group does the goose belong to?",["bird","mammal","reptile","amphibian"],0],[7,"Which animal group does the duck belong to?",["bird","mammal","reptile","amphibian"],0],[7,"Which animal group does the parrot belong to?",["bird","mammal","reptile","amphibian"],0],[7,"Which animal group does the toucan belong to?",["bird","mammal","reptile","amphibian"],0],[7,"Which animal group does the woodpecker belong to?",["bird","mammal","reptile","amphibian"],0],[7,"Which animal group does the owl belong to?",["bird","mammal","reptile","amphibian"],0],[7,"Which animal group does the hawk belong to?",["bird","mammal","reptile","amphibian"],0],[7,"Which animal group does the falcon belong to?",["bird","mammal","reptile","amphibian"],0],[7,"Which animal group does the raven belong to?",["bird","mammal","reptile","amphibian"],0],[7,"Which animal group does the crow belong to?",["bird","mammal","reptile","amphibian"],0],[7,"Which animal group does the pigeon belong to?",["bird","mammal","reptile","amphibian"],0],[7,"Which animal group does the iguana belong to?",["reptile","mammal","bird","amphibian"],0],[7,"Which animal group does the gecko belong to?",["reptile","mammal","bird","amphibian"],0],[7,"Which animal group does the chameleon belong to?",["reptile","mammal","bird","amphibian"],0],[7,"Which animal group does the crocodile belong to?",["reptile","mammal","bird","amphibian"],0],[7,"Which animal group does the alligator belong to?",["reptile","mammal","bird","amphibian"],0],[7,"Which animal group does the tortoise belong to?",["reptile","mammal","bird","amphibian"],0],[7,"Which animal group does the python belong to?",["reptile","mammal","bird","amphibian"],0],[7,"Which animal group does the cobra belong to?",["reptile","mammal","bird","amphibian"],0],[7,"Which animal group does the rattlesnake belong to?",["reptile","mammal","bird","amphibian"],0],[7,"Which animal group does the frog belong to?",["amphibian","mammal","bird","reptile"],0],[7,"Which animal group does the toad belong to?",["amphibian","mammal","bird","reptile"],0],[7,"Which animal group does the salamander belong to?",["amphibian","mammal","bird","reptile"],0],[7,"Which animal group does the newt belong to?",["amphibian","mammal","bird","reptile"],0],[7,"Which animal group does the axolotl belong to?",["amphibian","mammal","bird","reptile"],0],[7,"Which animal group does the ant belong to?",["insect","mammal","bird","reptile"],0],[7,"Which animal group does the bee belong to?",["insect","mammal","bird","reptile"],0],[7,"Which animal group does the butterfly belong to?",["insect","mammal","bird","reptile"],0],[7,"Which animal group does the moth belong to?",["insect","mammal","bird","reptile"],0],[7,"Which animal group does the beetle belong to?",["insect","mammal","bird","reptile"],0],[7,"Which animal group does the dragonfly belong to?",["insect","mammal","bird","reptile"],0],[7,"Which animal group does the grasshopper belong to?",["insect","mammal","bird","reptile"],0],[7,"Which animal group does the cricket belong to?",["insect","mammal","bird","reptile"],0],[7,"Which animal group does the mosquito belong to?",["insect","mammal","bird","reptile"],0],[7,"Which animal group does the termite belong to?",["insect","mammal","bird","reptile"],0],[7,"Which animal group does the ladybug belong to?",["insect","mammal","bird","reptile"],0]]);

  banks.knowledge.push(...[[10,"What is the capital of Canada?",["Ottawa","Paris","Tokyo","Rome"],0],[10,"What is the capital of France?",["Paris","Ottawa","Tokyo","Rome"],0],[10,"What is the capital of Japan?",["Tokyo","Ottawa","Paris","Rome"],0],[10,"What is the capital of Italy?",["Rome","Ottawa","Paris","Tokyo"],0],[10,"What is the capital of Germany?",["Berlin","Ottawa","Paris","Tokyo"],0],[10,"What is the capital of Spain?",["Madrid","Ottawa","Paris","Tokyo"],0],[10,"What is the capital of Portugal?",["Lisbon","Ottawa","Paris","Tokyo"],0],[10,"What is the capital of Greece?",["Athens","Ottawa","Paris","Tokyo"],0],[10,"What is the capital of Egypt?",["Cairo","Ottawa","Paris","Tokyo"],0],[10,"What is the capital of India?",["New Delhi","Ottawa","Paris","Tokyo"],0],[10,"What is the capital of Australia?",["Canberra","Ottawa","Paris","Tokyo"],0],[10,"What is the capital of New Zealand?",["Wellington","Ottawa","Paris","Tokyo"],0],[10,"What is the capital of Kenya?",["Nairobi","Ottawa","Paris","Tokyo"],0],[10,"What is the capital of Thailand?",["Bangkok","Ottawa","Paris","Tokyo"],0],[10,"What is the capital of South Korea?",["Seoul","Ottawa","Paris","Tokyo"],0],[10,"What is the capital of Norway?",["Oslo","Ottawa","Paris","Tokyo"],0],[10,"What is the capital of Sweden?",["Stockholm","Ottawa","Paris","Tokyo"],0],[10,"What is the capital of Finland?",["Helsinki","Ottawa","Paris","Tokyo"],0],[10,"What is the capital of Denmark?",["Copenhagen","Ottawa","Paris","Tokyo"],0],[10,"What is the capital of Ireland?",["Dublin","Ottawa","Paris","Tokyo"],0]]);
  banks.science.push(...[[10,"What is the chemical symbol for hydrogen?",["H","He","C","N"],0],[10,"What is the chemical symbol for helium?",["He","H","C","N"],0],[10,"What is the chemical symbol for carbon?",["C","H","He","N"],0],[10,"What is the chemical symbol for nitrogen?",["N","H","He","C"],0],[10,"What is the chemical symbol for oxygen?",["O","H","He","C"],0],[10,"What is the chemical symbol for sodium?",["Na","H","He","C"],0],[10,"What is the chemical symbol for magnesium?",["Mg","H","He","C"],0],[10,"What is the chemical symbol for aluminium?",["Al","H","He","C"],0],[10,"What is the chemical symbol for silicon?",["Si","H","He","C"],0],[10,"What is the chemical symbol for chlorine?",["Cl","H","He","C"],0],[10,"What is the chemical symbol for potassium?",["K","H","He","C"],0],[10,"What is the chemical symbol for calcium?",["Ca","H","He","C"],0],[10,"What is the chemical symbol for iron?",["Fe","H","He","C"],0],[10,"What is the chemical symbol for copper?",["Cu","H","He","C"],0],[10,"What is the chemical symbol for zinc?",["Zn","H","He","C"],0],[10,"What is the chemical symbol for silver?",["Ag","H","He","C"],0],[10,"What is the chemical symbol for gold?",["Au","H","He","C"],0],[10,"What is the chemical symbol for tin?",["Sn","H","He","C"],0],[10,"What is the chemical symbol for neon?",["Ne","H","He","C"],0],[10,"What is the chemical symbol for argon?",["Ar","H","He","C"],0]]);
  banks.spelling.push(...[[7,"What is the plural of child?",["children","mice","geese","teeth"],0],[7,"What is the plural of mouse?",["mice","children","geese","teeth"],0],[7,"What is the plural of goose?",["geese","children","mice","teeth"],0],[7,"What is the plural of tooth?",["teeth","children","mice","geese"],0],[7,"What is the plural of foot?",["feet","children","mice","geese"],0],[7,"What is the plural of person?",["people","children","mice","geese"],0],[7,"What is the plural of leaf?",["leaves","children","mice","geese"],0],[7,"What is the plural of knife?",["knives","children","mice","geese"],0],[7,"What is the plural of wolf?",["wolves","children","mice","geese"],0],[7,"What is the plural of shelf?",["shelves","children","mice","geese"],0],[7,"What is the plural of city?",["cities","children","mice","geese"],0],[7,"What is the plural of baby?",["babies","children","mice","geese"],0],[7,"What is the plural of berry?",["berries","children","mice","geese"],0],[7,"What is the plural of box?",["boxes","children","mice","geese"],0],[7,"What is the plural of bus?",["buses","children","mice","geese"],0],[7,"What is the plural of church?",["churches","children","mice","geese"],0],[7,"What is the plural of dish?",["dishes","children","mice","geese"],0],[7,"What is the plural of brush?",["brushes","children","mice","geese"],0],[7,"What is the plural of potato?",["potatoes","children","mice","geese"],0],[7,"What is the plural of tomato?",["tomatoes","children","mice","geese"],0]]);
  banks.colours.push(...[[4,"How many sides are there in 2 separate triangles altogether?",["6","7","5","9"],0],[4,"How many sides are there in 3 separate triangles altogether?",["9","10","8","12"],0],[4,"How many sides are there in 4 separate triangles altogether?",["12","13","11","15"],0],[4,"How many sides are there in 5 separate triangles altogether?",["15","16","14","18"],0],[4,"How many sides are there in 6 separate triangles altogether?",["18","19","17","21"],0],[4,"How many sides are there in 7 separate triangles altogether?",["21","22","20","24"],0],[4,"How many sides are there in 8 separate triangles altogether?",["24","25","23","27"],0],[4,"How many sides are there in 9 separate triangles altogether?",["27","28","26","30"],0],[4,"How many sides are there in 10 separate triangles altogether?",["30","31","29","33"],0],[4,"How many sides are there in 11 separate triangles altogether?",["33","34","32","36"],0],[4,"How many sides are there in 12 separate triangles altogether?",["36","37","35","39"],0],[4,"How many sides are there in 2 separate squares altogether?",["8","9","7","12"],0],[4,"How many sides are there in 3 separate squares altogether?",["12","13","11","16"],0],[4,"How many sides are there in 4 separate squares altogether?",["16","17","15","20"],0],[4,"How many sides are there in 5 separate squares altogether?",["20","21","19","24"],0],[4,"How many sides are there in 6 separate squares altogether?",["24","25","23","28"],0],[4,"How many sides are there in 7 separate squares altogether?",["28","29","27","32"],0],[4,"How many sides are there in 8 separate squares altogether?",["32","33","31","36"],0],[4,"How many sides are there in 9 separate squares altogether?",["36","37","35","40"],0],[4,"How many sides are there in 10 separate squares altogether?",["40","41","39","44"],0],[4,"How many sides are there in 11 separate squares altogether?",["44","45","43","48"],0],[4,"How many sides are there in 12 separate squares altogether?",["48","49","47","52"],0],[7,"How many sides are there in 2 separate pentagons altogether?",["10","11","9","15"],0],[7,"How many sides are there in 3 separate pentagons altogether?",["15","16","14","20"],0],[7,"How many sides are there in 4 separate pentagons altogether?",["20","21","19","25"],0],[7,"How many sides are there in 5 separate pentagons altogether?",["25","26","24","30"],0],[7,"How many sides are there in 6 separate pentagons altogether?",["30","31","29","35"],0],[7,"How many sides are there in 7 separate pentagons altogether?",["35","36","34","40"],0],[7,"How many sides are there in 8 separate pentagons altogether?",["40","41","39","45"],0],[7,"How many sides are there in 9 separate pentagons altogether?",["45","46","44","50"],0],[7,"How many sides are there in 10 separate pentagons altogether?",["50","51","49","55"],0],[7,"How many sides are there in 11 separate pentagons altogether?",["55","56","54","60"],0],[7,"How many sides are there in 12 separate pentagons altogether?",["60","61","59","65"],0],[7,"How many sides are there in 2 separate hexagons altogether?",["12","13","11","18"],0],[7,"How many sides are there in 3 separate hexagons altogether?",["18","19","17","24"],0],[7,"How many sides are there in 4 separate hexagons altogether?",["24","25","23","30"],0],[7,"How many sides are there in 5 separate hexagons altogether?",["30","31","29","36"],0],[7,"How many sides are there in 6 separate hexagons altogether?",["36","37","35","42"],0],[7,"How many sides are there in 7 separate hexagons altogether?",["42","43","41","48"],0],[7,"How many sides are there in 8 separate hexagons altogether?",["48","49","47","54"],0],[7,"How many sides are there in 9 separate hexagons altogether?",["54","55","53","60"],0],[7,"How many sides are there in 10 separate hexagons altogether?",["60","61","59","66"],0],[7,"How many sides are there in 11 separate hexagons altogether?",["66","67","65","72"],0],[7,"How many sides are there in 12 separate hexagons altogether?",["72","73","71","78"],0],[7,"How many sides are there in 2 separate octagons altogether?",["16","17","15","24"],0],[7,"How many sides are there in 3 separate octagons altogether?",["24","25","23","32"],0],[7,"How many sides are there in 4 separate octagons altogether?",["32","33","31","40"],0],[7,"How many sides are there in 5 separate octagons altogether?",["40","41","39","48"],0],[7,"How many sides are there in 6 separate octagons altogether?",["48","49","47","56"],0],[7,"How many sides are there in 7 separate octagons altogether?",["56","57","55","64"],0],[7,"How many sides are there in 8 separate octagons altogether?",["64","65","63","72"],0],[7,"How many sides are there in 9 separate octagons altogether?",["72","73","71","80"],0],[7,"How many sides are there in 10 separate octagons altogether?",["80","81","79","88"],0],[7,"How many sides are there in 11 separate octagons altogether?",["88","89","87","96"],0],[7,"How many sides are there in 12 separate octagons altogether?",["96","97","95","104"],0],[7,"How many sides are there in 2 separate decagons altogether?",["20","21","19","30"],0],[7,"How many sides are there in 3 separate decagons altogether?",["30","31","29","40"],0],[7,"How many sides are there in 4 separate decagons altogether?",["40","41","39","50"],0],[7,"How many sides are there in 5 separate decagons altogether?",["50","51","49","60"],0],[7,"How many sides are there in 6 separate decagons altogether?",["60","61","59","70"],0],[7,"How many sides are there in 7 separate decagons altogether?",["70","71","69","80"],0],[7,"How many sides are there in 8 separate decagons altogether?",["80","81","79","90"],0],[7,"How many sides are there in 9 separate decagons altogether?",["90","91","89","100"],0],[7,"How many sides are there in 10 separate decagons altogether?",["100","101","99","110"],0],[7,"How many sides are there in 11 separate decagons altogether?",["110","111","109","120"],0],[7,"How many sides are there in 12 separate decagons altogether?",["120","121","119","130"],0]]);
  banks.logic.push(...[[7,"Find the missing number: 2, □, 6, 8",["4","3","5","6"],0],[7,"Find the missing number: 2, □, 8, 11",["5","4","6","8"],0],[7,"Find the missing number: 2, □, 10, 14",["6","5","7","10"],0],[7,"Find the missing number: 2, □, 12, 17",["7","6","8","12"],0],[7,"Find the missing number: 3, □, 7, 9",["5","4","6","7"],0],[7,"Find the missing number: 3, □, 9, 12",["6","5","7","9"],0],[7,"Find the missing number: 3, □, 11, 15",["7","6","8","11"],0],[7,"Find the missing number: 3, □, 13, 18",["8","7","9","13"],0],[7,"Find the missing number: 4, □, 8, 10",["6","5","7","8"],0],[7,"Find the missing number: 4, □, 10, 13",["7","6","8","10"],0],[7,"Find the missing number: 4, □, 12, 16",["8","7","9","12"],0],[7,"Find the missing number: 4, □, 14, 19",["9","8","10","14"],0],[7,"Find the missing number: 5, □, 9, 11",["7","6","8","9"],0],[7,"Find the missing number: 5, □, 11, 14",["8","7","9","11"],0],[7,"Find the missing number: 5, □, 13, 17",["9","8","10","13"],0],[7,"Find the missing number: 5, □, 15, 20",["10","9","11","15"],0],[7,"Find the missing number: 6, □, 10, 12",["8","7","9","10"],0],[7,"Find the missing number: 6, □, 12, 15",["9","8","10","12"],0],[7,"Find the missing number: 6, □, 14, 18",["10","9","11","14"],0],[7,"Find the missing number: 6, □, 16, 21",["11","10","12","16"],0],[7,"Find the missing number: 7, □, 11, 13",["9","8","10","11"],0],[7,"Find the missing number: 7, □, 13, 16",["10","9","11","13"],0],[7,"Find the missing number: 7, □, 15, 19",["11","10","12","15"],0],[7,"Find the missing number: 7, □, 17, 22",["12","11","13","17"],0],[7,"Find the missing number: 8, □, 12, 14",["10","9","11","12"],0],[7,"Find the missing number: 8, □, 14, 17",["11","10","12","14"],0],[7,"Find the missing number: 8, □, 16, 20",["12","11","13","16"],0],[7,"Find the missing number: 8, □, 18, 23",["13","12","14","18"],0],[7,"Find the missing number: 9, □, 13, 15",["11","10","12","13"],0],[7,"Find the missing number: 9, □, 15, 18",["12","11","13","15"],0],[7,"Find the missing number: 9, □, 17, 21",["13","12","14","17"],0],[7,"Find the missing number: 9, □, 19, 24",["14","13","15","19"],0],[7,"Find the missing number: 10, □, 14, 16",["12","11","13","14"],0],[7,"Find the missing number: 10, □, 16, 19",["13","12","14","16"],0],[7,"Find the missing number: 10, □, 18, 22",["14","13","15","18"],0],[7,"Find the missing number: 10, □, 20, 25",["15","14","16","20"],0],[7,"Find the missing number: 11, □, 15, 17",["13","12","14","15"],0],[7,"Find the missing number: 11, □, 17, 20",["14","13","15","17"],0],[7,"Find the missing number: 11, □, 19, 23",["15","14","16","19"],0],[7,"Find the missing number: 11, □, 21, 26",["16","15","17","21"],0],[7,"Find the missing number: 12, □, 16, 18",["14","13","15","16"],0],[7,"Find the missing number: 12, □, 18, 21",["15","14","16","18"],0],[7,"Find the missing number: 12, □, 20, 24",["16","15","17","20"],0],[7,"Find the missing number: 12, □, 22, 27",["17","16","18","22"],0]]);

  function shuffle(items) {
    const result = [...items];

    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }

    return result;
  }

  function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function maths(age, count = 100) {
    const questions = [];
    const seen = new Set();

    for (let attempt = 0;
         questions.length < count && attempt < count * 30;
         attempt++) {

      const max = age >= 10 ? 50 : age >= 7 ? 20 : 10;

      let a = randomInt(1, max);
      let b = randomInt(1, max);
      let answer;
      let symbol;

      const operation = randomInt(0, age >= 10 ? 3 : age >= 7 ? 2 : 1);

      if (operation === 0) {
        symbol = "+";
        answer = a + b;
      } else if (operation === 1) {
        symbol = "−";
        if (b > a) [a, b] = [b, a];
        answer = a - b;
      } else if (operation === 2) {
        symbol = "×";
        a = randomInt(2, 12);
        b = randomInt(2, 12);
        answer = a * b;
      } else {
        symbol = "÷";
        b = randomInt(2, 12);
        answer = randomInt(2, 12);
        a = b * answer;
      }

      const question = `What is ${a} ${symbol} ${b}?`;

      if (seen.has(question)) continue;
      seen.add(question);

      const choices = new Set([answer]);

      while (choices.size < 4) {
        choices.add(Math.max(0, answer + randomInt(-10, 10)));
      }

      const options = shuffle([...choices]);

      questions.push([
        question,
        options.map(String),
        options.indexOf(answer)
      ]);
    }

    return questions;
  }


  // Topic-specific practice generated from factual vocabulary.
  const facts = {
    animals: [["dog","puppy"],["cat","kitten"],["cow","calf"],["horse","foal"],["sheep","lamb"],["goat","kid"],["duck","duckling"],["hen","chick"],["lion","cub"],["deer","fawn"],["pig","piglet"],["goose","gosling"]],
    science: [["eyes","seeing"],["ears","hearing"],["nose","smelling"],["tongue","tasting"],["skin","touching"],["heart","pumping blood"],["lungs","breathing"],["teeth","chewing"],["roots","absorbing water"],["leaves","making food using light"]],
    knowledge: [["Monday","Tuesday"],["Tuesday","Wednesday"],["Wednesday","Thursday"],["Thursday","Friday"],["Friday","Saturday"],["Saturday","Sunday"],["Sunday","Monday"],["January","February"],["February","March"],["March","April"],["April","May"],["May","June"],["June","July"],["July","August"],["August","September"],["September","October"],["October","November"],["November","December"],["December","January"]]
  };
  function practice(category,age){
    const out=[];
    function add(q,a,wrong){
      const opts=[String(a),...shuffle([...new Set(wrong.map(String))].filter(x=>x!==String(a))).slice(0,3)];
      if(opts.length===4)out.push([q,opts,0]);
    }
    if(category==="animals"||category==="science"||category==="knowledge"){
      const rows=facts[category];
      for(const [a,b] of rows){
        const prompt=category==="animals"?"What is a baby "+a+" called?":category==="science"?"What are "+a+" mainly used for?":"What comes immediately after "+a+"?";
        add(prompt,b,rows.map(x=>x[1]));
      }
    }
    if(category==="spelling"){
      const words="apple banana orange mango grape lemon peach pear plum melon cherry berry rabbit tiger zebra panda horse sheep turtle monkey dolphin elephant garden flower water cloud rain snow wind river ocean mountain forest school pencil paper book chair table window door house kitchen bedroom blanket pillow jacket shoes socks shirt train bicycle airplane boat truck bus happy gentle bright quiet little purple yellow green orange silver golden circle square triangle rectangle music dance story picture family friend mother father sister brother morning evening summer winter spring autumn bread cheese carrot potato tomato cucumber pumpkin butterfly rainbow sunshine".split(" ");
      for(const w of new Set(words)){
        const i=age===4?0:Math.floor(w.length/2);
        add("Complete the word: "+w.slice(0,i)+"□"+w.slice(i+1),w[i],"abcdefghijklmnopqrstuvwxyz".split(""));
      }
    }
    if(category==="colours"){
      const shapes=[["triangle",3],["square",4],["rectangle",4],["pentagon",5],["hexagon",6],["octagon",8],["decagon",10]].filter(x=>age>4||x[1]<=4);
      for(const [shape,n] of shapes)for(let k=2;k<= (age===4?10:20);k++)add("How many corners do "+k+" separate "+shape+"s have altogether?",n*k,[n*k-1,n*k+1,n*k+n,n*k-n]);
    }
    if(category==="logic"){
      for(let start=1;start<=25;start++)for(let step=1;step<=(age===4?4:8);step++)add("What comes next: "+[start,start+step,start+2*step,start+3*step].join(", ")+"?",start+4*step,[start+4*step-1,start+4*step+1,start+5*step]);
    }
    return out;
  }

  function getQuestions(category, age = 7, count = 20) {
    age = Number(age);

    if (![4, 7, 10].includes(age)) age = 7;

    if (category === "maths") {
      return maths(age, count);
    }

    let source = category === "mixed"
      ? Object.values(banks).flat()
      : banks[category] || [];

    source = source
      .filter(q => q[0] <= age)
      .map(q => {
        const correct = q[2][q[3]];
        const options = shuffle(q[2]);

        return [
          q[1],
          options,
          options.indexOf(correct)
        ];
      });

    if (category === "mixed") {
      source.push(...maths(age, 100),...Object.keys(banks).flatMap(k=>practice(k,age)));
    } else { source.push(...practice(category,age)); }
    source = [...new Map(source.map(q=>[q[0],q])).values()].map(q=>{const correct=q[1][q[2]];const opts=shuffle(q[1]);return [q[0],opts,opts.indexOf(correct)];});

    return shuffle(source).slice(0, count);
  }

  return {
    categories,
    getQuestions
  };
})();

if (typeof window !== "undefined") {
  window.EnglishQuizzes = EnglishQuizzes;
}
