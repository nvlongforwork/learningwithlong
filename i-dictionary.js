// I Dictionary — Interactive vocabulary exercises module
(function() {
'use strict';
var IMG_BASE = 'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/starters/vocabulary/';

var TOPICS = {
    animals: {
        name: 'Animals', icon: 'fa-paw',
        levels: {
            'pre-a1-starters': [
                {w:'animal',img:'animals/animal.webp',vi:'con v\u1EADt'},
                {w:'bear',img:'animals/bear.webp',vi:'con g\u1EA5u'},
                {w:'bee',img:'animals/bee.webp',vi:'con ong'},
                {w:'bird',img:'animals/bird.webp',vi:'con chim'},
                {w:'cat',img:'animals/cat.webp',vi:'con m\u00E8o'},
                {w:'chicken',img:'animals/chicken.webp',vi:'con g\u00E0'},
                {w:'cow',img:'animals/cow.webp',vi:'con b\u00F2'},
                {w:'crocodile',img:'animals/crocodile.webp',vi:'con c\u00E1 s\u1EA5u'},
                {w:'dog',img:'animals/dog.webp',vi:'con ch\u00F3'},
                {w:'donkey',img:'animals/donkey.webp',vi:'con l\u1EEBa'},
                {w:'duck',img:'animals/duck.webp',vi:'con v\u1ECBt'},
                {w:'elephant',img:'animals/elephant.webp',vi:'con voi'},
                {w:'fish',img:'animals/fish.webp',vi:'con c\u00E1'},
                {w:'frog',img:'animals/frog.webp',vi:'con \u1EBFch'},
                {w:'giraffe',img:'animals/giraffe.webp',vi:'h\u01B0\u01A1u cao c\u1ED5'},
                {w:'goat',img:'animals/goat.webp',vi:'con d\u00EA'},
                {w:'hippo',img:'animals/hippo.webp',vi:'h\u00E0 m\u00E3'},
                {w:'horse',img:'animals/horse.webp',vi:'con ng\u1EF1a'},
                {w:'jellyfish',img:'animals/jellyfish.webp',vi:'con s\u1EE9a'},
                {w:'lizard',img:'animals/lizard.webp',vi:'con th\u1EB1n l\u1EB1n'},
                {w:'monkey',img:'animals/monkey.webp',vi:'con kh\u1EC9'},
                {w:'mouse',img:'animals/mouse.webp',vi:'con chu\u1ED9t'},
                {w:'pet',img:'animals/pet.webp',vi:'th\u00FA c\u01B0ng'},
                {w:'polar bear',img:'animals/polar-bear.webp',vi:'g\u1EA5u B\u1EAFc C\u1EF1c'},
                {w:'sheep',img:'animals/sheep.webp',vi:'con c\u1EEBu'},
                {w:'snake',img:'animals/snake.webp',vi:'con r\u1EAFn'},
                {w:'spider',img:'animals/spider.webp',vi:'con nh\u1EC7n'},
                {w:'tail',img:'animals/tail.webp',vi:'\u0111u\u00F4i'},
                {w:'tiger',img:'animals/tiger.webp',vi:'con h\u1ED5'},
                {w:'zebra',img:'animals/zebra.webp',vi:'ng\u1EF1a v\u1EB1n'},
                {w:'zoo',img:'animals/zoo.webp',vi:'s\u1EDF th\u00FA'}
            ],
            'a1-movers': [
                {w:'bat',img:'animals/bat.webp',vi:'con d\u01A1i'},
                {w:'cage',img:'animals/cage.webp',vi:'l\u1ED3ng/chu\u1ED3ng'},
                {w:'dolphin',img:'animals/dolphin.webp',vi:'c\u00E1 heo'},
                {w:'fly',img:'animals/fly.webp',vi:'con ru\u1ED3i'},
                {w:'kangaroo',img:'animals/kangaroo.webp',vi:'chu\u1ED9t t\u00FAi'},
                {w:'kitten',img:'animals/kitten.webp',vi:'m\u00E8o con'},
                {w:'lion',img:'animals/lion.webp',vi:'s\u01B0 t\u1EED'},
                {w:'panda',img:'animals/panda.webp',vi:'g\u1EA5u tr\u00FAc'},
                {w:'parrot',img:'animals/parrot.webp',vi:'con v\u1EB9t'},
                {w:'penguin',img:'animals/penguin.webp',vi:'ch\u00EDm c\u00E1nh c\u1EE5t'},
                {w:'puppy',img:'animals/puppy.webp',vi:'ch\u00F3 con'},
                {w:'rabbit',img:'animals/rabbit.webp',vi:'con th\u1ECF'},
                {w:'shark',img:'animals/shark.webp',vi:'c\u00E1 m\u1EADp'},
                {w:'snail',img:'animals/snail.webp',vi:'con \u1ED1c s\u00EAn'},
                {w:'whale',img:'animals/whale.webp',vi:'c\u00E1 voi'}
            ],
            'a2-flyers': [
                {w:'beetle',img:'animals/beetle.webp',vi:'con b\u1ECD'},
                {w:'butterfly',img:'animals/butterfly.webp',vi:'con b\u01B0\u1EDBm'},
                {w:'camel',img:'animals/camel.webp',vi:'con l\u1EA1c \u0111\u00E0'},
                {w:'creature',img:'animals/creature.webp',vi:'sinh v\u1EADt'},
                {w:'dinosaur',img:'animals/dinosaur.webp',vi:'kh\u1EE7ng long'},
                {w:'eagle',img:'animals/eagle.webp',vi:'\u0111\u1EA1i b\u00E0ng'},
                {w:'extinct',img:'animals/extinct.webp',vi:'tuy\u1EC7t ch\u1EE7ng'},
                {w:'fur',img:'animals/fur.webp',vi:'l\u00F4ng th\u00FA'},
                {w:'insect',img:'animals/insect.webp',vi:'c\u00F4n tr\u00F9ng'},
                {w:'nest',img:'animals/nest.webp',vi:'t\u1ED5 chim'},
                {w:'octopus',img:'animals/octopus.webp',vi:'b\u1EA1ch tu\u1ED9c'},
                {w:'swan',img:'animals/swan.webp',vi:'thi\u00EAn nga'},
                {w:'tortoise',img:'animals/tortoise.webp',vi:'r\u00F9a c\u1EA1n'},
                {w:'wild',img:'animals/wild.webp',vi:'hoang d\u00E3'},
                {w:'wing',img:'animals/wing.webp',vi:'c\u00E1nh'}
            ]
        }
    },
    clothes: {
        name: 'Clothes', icon: 'fa-shirt',
        levels: {
            'pre-a1-starters': [
                {w:'bag',img:'clothes/bag.webp',vi:'c\u00E1i t\u00FAi'},
                {w:'baseball cap',img:'clothes/baseball-cap.webp',vi:'m\u0169 l\u01B0\u1EE1i trai'},
                {w:'boots',img:'clothes/boots.webp',vi:'\u1EE7ng'},
                {w:'clothes',img:'clothes/clothes.webp',vi:'qu\u1EA7n \u00E1o'},
                {w:'dress',img:'clothes/dress.webp',vi:'\u0111\u1EA7m/v\u00E1y'},
                {w:'glasses',img:'clothes/glasses.webp',vi:'k\u00EDnh m\u1EAFt'},
                {w:'handbag',img:'clothes/handbag.webp',vi:'t\u00FAi x\u00E1ch'},
                {w:'hat',img:'clothes/hat.webp',vi:'m\u0169/n\u00F3n'},
                {w:'jacket',img:'clothes/jacket.webp',vi:'\u00E1o kho\u00E1c'},
                {w:'jeans',img:'clothes/jeans.webp',vi:'qu\u1EA7n jean'},
                {w:'shirt',img:'clothes/shirt.webp',vi:'\u00E1o s\u01A1 mi'},
                {w:'shoe',img:'clothes/shoe.webp',vi:'gi\u00E0y'},
                {w:'shorts',img:'clothes/shorts.webp',vi:'qu\u1EA7n \u0111\u00F9i'},
                {w:'skirt',img:'clothes/skirt.webp',vi:'ch\u00E2n v\u00E1y'},
                {w:'sock',img:'clothes/sock.webp',vi:'t\u1EA5t/v\u1EDB'},
                {w:'trousers',img:'clothes/trousers.webp',vi:'qu\u1EA7n d\u00E0i'},
                {w:'T-shirt',img:'clothes/t-shirt.webp',vi:'\u00E1o ph\u00F4ng'},
                {w:'wear',img:'clothes/wear.webp',vi:'m\u1EB7c'}
            ],
            'a1-movers': [
                {w:'coat',img:'clothes/coat.webp',vi:'\u00E1o kho\u00E1c d\u00E0i'},
                {w:'helmet',img:'clothes/helmet.webp',vi:'m\u0169 b\u1EA3o hi\u1EC3m'},
                {w:'scarf',img:'clothes/scarf.webp',vi:'kh\u0103n qu\u00E0ng'},
                {w:'sweater',img:'clothes/sweater.webp',vi:'\u00E1o len'},
                {w:'swimsuit',img:'clothes/swimsuit.webp',vi:'\u0111\u1ED3 b\u01A1i'}
            ],
            'a2-flyers': [
                {w:'belt',img:'clothes/belt.webp',vi:'th\u1EAFt l\u01B0ng'},
                {w:'bracelet',img:'clothes/bracelet.webp',vi:'v\u00F2ng tay'},
                {w:'costume',img:'clothes/costume.webp',vi:'trang ph\u1EE5c'},
                {w:'crown',img:'clothes/crown.webp',vi:'v\u01B0\u01A1ng mi\u1EC7n'},
                {w:'glove',img:'clothes/glove.webp',vi:'g\u0103ng tay'},
                {w:'necklace',img:'clothes/necklace.webp',vi:'v\u00F2ng c\u1ED5'},
                {w:'pocket',img:'clothes/pocket.webp',vi:'t\u00FAi \u00E1o'},
                {w:'pyjamas',img:'clothes/pyjamas.webp',vi:'\u0111\u1ED3 ng\u1EE7'},
                {w:'ring',img:'clothes/ring.webp',vi:'nh\u1EABn'},
                {w:'spot',img:'clothes/spot.webp',vi:'ch\u1EA5m bi'},
                {w:'spotted',img:'clothes/spotted.webp',vi:'c\u00F3 ch\u1EA5m bi'},
                {w:'stripe',img:'clothes/stripe.webp',vi:'s\u1ECDc'},
                {w:'striped',img:'clothes/striped.webp',vi:'c\u00F3 s\u1ECDc'},
                {w:'sunglasses',img:'clothes/sunglasses.webp',vi:'k\u00EDnh r\u00E2m'},
                {w:'trainers',img:'clothes/trainers.webp',vi:'gi\u00E0y th\u1EC3 thao'},
                {w:'umbrella',img:'clothes/umbrella.webp',vi:'\u00F4/d\u00F9'},
                {w:'uniform',img:'clothes/uniform.webp',vi:'\u0111\u1ED3ng ph\u1EE5c'}
            ]
        }
    },
    'body-and-face': {
        name: 'The Body & Face', icon: 'fa-child',
        levels: {
            'pre-a1-starters': [
                {w:'arm',img:'body-and-face/arm.webp',vi:'c\u00E1nh tay'},
                {w:'body',img:'body-and-face/body.webp',vi:'c\u01A1 th\u1EC3'},
                {w:'ear',img:'body-and-face/ear.webp',vi:'tai'},
                {w:'eye',img:'body-and-face/eye.webp',vi:'m\u1EAFt'},
                {w:'face',img:'body-and-face/face.webp',vi:'khu\u00F4n m\u1EB7t'},
                {w:'foot',img:'body-and-face/foot.webp',vi:'b\u00E0n ch\u00E2n'},
                {w:'hair',img:'body-and-face/hair.webp',vi:'t\u00F3c'},
                {w:'hand',img:'body-and-face/hand.webp',vi:'b\u00E0n tay'},
                {w:'head',img:'body-and-face/head.webp',vi:'\u0111\u1EA7u'},
                {w:'leg',img:'body-and-face/leg.webp',vi:'ch\u00E2n'},
                {w:'mouth',img:'body-and-face/mouth.webp',vi:'mi\u1EC7ng'},
                {w:'nose',img:'body-and-face/nose.webp',vi:'m\u0169i'},
                {w:'smile',img:'body-and-face/smile.webp',vi:'n\u1EE5 c\u01B0\u1EDDi'}
            ],
            'a1-movers': [
                {w:'back',img:'body-and-face/back.webp',vi:'l\u01B0ng'},
                {w:'beard',img:'body-and-face/beard.webp',vi:'r\u00E2u'},
                {w:'blonde',img:'body-and-face/blonde.webp',vi:'t\u00F3c v\u00E0ng'},
                {w:'curly',img:'body-and-face/curly.webp',vi:'t\u00F3c xo\u0103n'},
                {w:'fair',img:'body-and-face/fair.webp',vi:'t\u00F3c v\u00E0ng nh\u1EA1t'},
                {w:'fat',img:'body-and-face/fat.webp',vi:'b\u00E9o/m\u1EADp'},
                {w:'moustache',img:'body-and-face/moustache.webp',vi:'r\u00E2u m\u00E9p'},
                {w:'neck',img:'body-and-face/neck.webp',vi:'c\u1ED5'},
                {w:'shoulder',img:'body-and-face/shoulder.webp',vi:'vai'},
                {w:'stomach',img:'body-and-face/stomach.webp',vi:'b\u1EE5ng/d\u1EA1 d\u00E0y'},
                {w:'thin',img:'body-and-face/thin.webp',vi:'g\u1EA7y/\u1ED1m'},
                {w:'tooth',img:'body-and-face/tooth.webp',vi:'r\u0103ng'}
            ],
            'a2-flyers': [
                {w:'elbow',img:'body-and-face/elbow.webp',vi:'khu\u1EF7u tay'},
                {w:'finger',img:'body-and-face/finger.webp',vi:'ng\u00F3n tay'},
                {w:'knee',img:'body-and-face/knee.webp',vi:'\u0111\u1EA7u g\u1ED1i'},
                {w:'toe',img:'body-and-face/toe.webp',vi:'ng\u00F3n ch\u00E2n'}
            ]
        }
    },
    'food-and-drink': {
        name: 'Food & Drink', icon: 'fa-utensils',
        levels: {
            'pre-a1-starters': [
                {w:'apple',img:'food-and-drink/apple.webp',vi:'qu\u1EA3 t\u00E1o'},
                {w:'banana',img:'food-and-drink/banana.webp',vi:'qu\u1EA3 chu\u1ED1i'},
                {w:'bean',img:'food-and-drink/bean.webp',vi:'\u0111\u1EADu'},
                {w:'bread',img:'food-and-drink/bread.webp',vi:'b\u00E1nh m\u00EC'},
                {w:'breakfast',img:'food-and-drink/breakfast.webp',vi:'b\u1EEFa s\u00E1ng'},
                {w:'burger',img:'food-and-drink/burger.webp',vi:'b\u00E1nh hamburger'},
                {w:'cake',img:'food-and-drink/cake.webp',vi:'b\u00E1nh ng\u1ECDt'},
                {w:'sweets',img:'food-and-drink/sweets.webp',vi:'k\u1EB9o'},
                {w:'carrot',img:'food-and-drink/carrot.webp',vi:'c\u00E0 r\u1ED1t'},
                {w:'chicken',img:'food-and-drink/chicken.webp',vi:'th\u1ECBt g\u00E0'},
                {w:'chips',img:'food-and-drink/chips.webp',vi:'khoai t\u00E2y chi\u00EAn'},
                {w:'chocolate',img:'food-and-drink/chocolate.webp',vi:'s\u00F4c\u00F4la'},
                {w:'coconut',img:'food-and-drink/coconut.webp',vi:'d\u1EEBa'},
                {w:'dinner',img:'food-and-drink/dinner.webp',vi:'b\u1EEFa t\u1ED1i'},
                {w:'drink',img:'food-and-drink/drink.webp',vi:'\u0111\u1ED3 u\u1ED1ng'},
                {w:'eat',img:'food-and-drink/eat.webp',vi:'\u0103n'},
                {w:'egg',img:'food-and-drink/egg.webp',vi:'tr\u1EE9ng'},
                {w:'fish',img:'food-and-drink/fish.webp',vi:'c\u00E1'},
                {w:'food',img:'food-and-drink/food.webp',vi:'th\u1EE9c \u0103n'},
                {w:'fruit',img:'food-and-drink/fruit.webp',vi:'tr\u00E1i c\u00E2y'},
                {w:'grape',img:'food-and-drink/grape.webp',vi:'nho'},
                {w:'ice cream',img:'food-and-drink/ice-cream.webp',vi:'kem'},
                {w:'juice',img:'food-and-drink/juice.webp',vi:'n\u01B0\u1EDBc \u00E9p'},
                {w:'kiwi',img:'food-and-drink/kiwi.webp',vi:'qu\u1EA3 kiwi'},
                {w:'lemon',img:'food-and-drink/lemon.webp',vi:'chanh v\u00E0ng'},
                {w:'lemonade',img:'food-and-drink/lemonade.webp',vi:'n\u01B0\u1EDBc chanh'},
                {w:'lime',img:'food-and-drink/lime.webp',vi:'chanh xanh'},
                {w:'lunch',img:'food-and-drink/lunch.webp',vi:'b\u1EEFa tr\u01B0a'},
                {w:'mango',img:'food-and-drink/mango.webp',vi:'xo\u00E0i'},
                {w:'meat',img:'food-and-drink/meat.webp',vi:'th\u1ECBt'},
                {w:'meatballs',img:'food-and-drink/meatballs.webp',vi:'th\u1ECBt vi\u00EAn'},
                {w:'milk',img:'food-and-drink/milk.webp',vi:'s\u1EEFa'},
                {w:'onion',img:'food-and-drink/onion.webp',vi:'h\u00E0nh t\u00E2y'},
                {w:'orange',img:'food-and-drink/orange.webp',vi:'cam'},
                {w:'pea',img:'food-and-drink/pea.webp',vi:'\u0111\u1EADu H\u00E0 Lan'},
                {w:'pear',img:'food-and-drink/pear.webp',vi:'l\u00EA'},
                {w:'pie',img:'food-and-drink/pie.webp',vi:'b\u00E1nh n\u01B0\u1EDBng'},
                {w:'pineapple',img:'food-and-drink/pineapple.webp',vi:'d\u1EE9a'},
                {w:'potato',img:'food-and-drink/potato.webp',vi:'khoai t\u00E2y'},
                {w:'rice',img:'food-and-drink/rice.webp',vi:'c\u01A1m/g\u1EA1o'},
                {w:'sausage',img:'food-and-drink/sausage.webp',vi:'x\u00FAc x\u00EDch'},
                {w:'tomato',img:'food-and-drink/tomato.webp',vi:'c\u00E0 chua'},
                {w:'water',img:'food-and-drink/water.webp',vi:'n\u01B0\u1EDBc'},
                {w:'watermelon',img:'food-and-drink/watermelon.webp',vi:'d\u01B0a h\u1EA5u'}
            ],
            'a1-movers': [
                {w:'bottle',img:'food-and-drink/bottle.webp',vi:'chai'},
                {w:'bowl',img:'food-and-drink/bowl.webp',vi:'b\u00E1t/t\u00F4'},
                {w:'cheese',img:'food-and-drink/cheese.webp',vi:'ph\u00F4 mai'},
                {w:'coffee',img:'food-and-drink/coffee.webp',vi:'c\u00E0 ph\u00EA'},
                {w:'cup',img:'food-and-drink/cup.webp',vi:'c\u1ED1c/t\u00E1ch'},
                {w:'glass',img:'food-and-drink/glass.webp',vi:'ly/c\u1ED1c th\u1EE7y tinh'},
                {w:'hungry',img:'food-and-drink/hungry.webp',vi:'\u0111\u00F3i'},
                {w:'milkshake',img:'food-and-drink/milkshake.webp',vi:'s\u1EEFa l\u1EAFc'},
                {w:'noodles',img:'food-and-drink/noodles.webp',vi:'m\u00EC/ph\u1EDF'},
                {w:'pancake',img:'food-and-drink/pancake.webp',vi:'b\u00E1nh k\u00EAp'},
                {w:'pasta',img:'food-and-drink/pasta.webp',vi:'m\u00EC \u00DD'},
                {w:'picnic',img:'food-and-drink/picnic.webp',vi:'d\u00E3 ngo\u1EA1i'},
                {w:'plate',img:'food-and-drink/plate.webp',vi:'\u0111\u0129a'},
                {w:'salad',img:'food-and-drink/salad.webp',vi:'salad'},
                {w:'sandwich',img:'food-and-drink/sandwich.webp',vi:'b\u00E1nh sandwich'},
                {w:'sauce',img:'food-and-drink/sauce.webp',vi:'n\u01B0\u1EDBc s\u1ED1t'},
                {w:'soup',img:'food-and-drink/soup.webp',vi:'s\u00FAp'},
                {w:'tea',img:'food-and-drink/tea.webp',vi:'tr\u00E0'},
                {w:'thirsty',img:'food-and-drink/thirsty.webp',vi:'kh\u00E1t'},
                {w:'vegetable',img:'food-and-drink/vegetable.webp',vi:'rau c\u1EE7'}
            ],
            'a2-flyers': [
                {w:'biscuit',img:'food-and-drink/biscuit.webp',vi:'b\u00E1nh quy'},
                {w:'butter',img:'food-and-drink/butter.webp',vi:'b\u01A1'},
                {w:'cereal',img:'food-and-drink/cereal.webp',vi:'ng\u0169 c\u1ED1c'},
                {w:'chopsticks',img:'food-and-drink/chopsticks.webp',vi:'\u0111\u0169a'},
                {w:'flour',img:'food-and-drink/flour.webp',vi:'b\u1ED9t m\u00EC'},
                {w:'fork',img:'food-and-drink/fork.webp',vi:'n\u0129a'},
                {w:'honey',img:'food-and-drink/honey.webp',vi:'m\u1EADt ong'},
                {w:'jam',img:'food-and-drink/jam.webp',vi:'m\u1EE9t'},
                {w:'knife',img:'food-and-drink/knife.webp',vi:'dao'},
                {w:'meal',img:'food-and-drink/meal.webp',vi:'b\u1EEFa \u0103n'},
                {w:'olives',img:'food-and-drink/olives.webp',vi:'\u00F4 liu'},
                {w:'pepper',img:'food-and-drink/pepper.webp',vi:'ti\u00EAu'},
                {w:'piece',img:'food-and-drink/piece.webp',vi:'mi\u1EBFng/ph\u1EA7n'},
                {w:'pizza',img:'food-and-drink/pizza.webp',vi:'pizza'},
                {w:'salt',img:'food-and-drink/salt.webp',vi:'mu\u1ED1i'},
                {w:'smell',img:'food-and-drink/smell.webp',vi:'m\u00F9i/ng\u1EEDi'},
                {w:'snack',img:'food-and-drink/snack.webp',vi:'\u0111\u1ED3 \u0103n v\u1EB7t'},
                {w:'spoon',img:'food-and-drink/spoon.webp',vi:'mu\u1ED7ng'},
                {w:'strawberry',img:'food-and-drink/strawberry.webp',vi:'d\u00E2u t\u00E2y'},
                {w:'sugar',img:'food-and-drink/sugar.webp',vi:'\u0111\u01B0\u1EDDng'},
                {w:'taste',img:'food-and-drink/taste.webp',vi:'v\u1ECB/n\u1EBFm'},
                {w:'yoghurt',img:'food-and-drink/yoghurt.webp',vi:'s\u1EEFa chua'}
            ]
        }
    },
    'health': {
        name: 'Health', icon: 'fa-heart-pulse',
        levels: {
            'a1-movers': [
                {w:'cold',img:'health/cold.webp',vi:'c\u1EA3m l\u1EA1nh'},
                {w:'cough',img:'health/cough.webp',vi:'ho'},
                {w:'cry',img:'health/cry.webp',vi:'kh\u00F3c'},
                {w:'dentist',img:'health/dentist.webp',vi:'nha s\u0129'},
                {w:'doctor',img:'health/doctor.webp',vi:'b\u00E1c s\u0129'},
                {w:'earache',img:'health/earache.webp',vi:'\u0111au tai'},
                {w:'fall',img:'health/fall.webp',vi:'ng\u00E3'},
                {w:'fine',img:'health/fine.webp',vi:'kh\u1ECFe'},
                {w:'headache',img:'health/headache.webp',vi:'\u0111au \u0111\u1EA7u'},
                {w:'hospital',img:'health/hospital.webp',vi:'b\u1EC7nh vi\u1EC7n'},
                {w:'ill',img:'health/ill.webp',vi:'\u1ED1m'},
                {w:'matter',img:'health/matter.webp',vi:'v\u1EA5n \u0111\u1EC1'},
                {w:'nurse',img:'health/nurse.webp',vi:'y t\u00E1'},
                {w:'sick',img:'health/sick.webp',vi:'b\u1ECB b\u1EC7nh'},
                {w:'stomach ache',img:'health/stomach-ache.webp',vi:'\u0111au b\u1EE5ng'},
                {w:'temperature',img:'health/temperature.webp',vi:'nhi\u1EC7t \u0111\u1ED9/s\u1ED1t'},
                {w:'tired',img:'health/tired.webp',vi:'m\u1EC7t'},
                {w:'toothache',img:'health/toothache.webp',vi:'\u0111au r\u0103ng'}
            ],
            'a2-flyers': [
                {w:'bandage',img:'health/bandage.webp',vi:'b\u0103ng'},
                {w:"chemist's",img:'health/chemists.webp',vi:'hi\u1EC7u thu\u1ED1c'},
                {w:'cut',img:'health/cut.webp',vi:'v\u1EBFt c\u1EAFt'},
                {w:'fall over',img:'health/fall-over.webp',vi:'ng\u00E3 xu\u1ED1ng'},
                {w:'medicine',img:'health/medicine.webp',vi:'thu\u1ED1c'},
                {w:'x-ray',img:'health/x-ray.webp',vi:'ch\u1EE5p X-quang'}
            ]
        }
    },
    'family-and-friends': {
        name: 'Family & Friends', icon: 'fa-people-group',
        levels: {
            'pre-a1-starters': [
                {w:'baby',img:'family-and-friends/baby.webp',vi:'em b\u00E9'},
                {w:'boy',img:'family-and-friends/boy.webp',vi:'con trai'},
                {w:'brother',img:'family-and-friends/brother.webp',vi:'anh/em trai'},
                {w:'child',img:'family-and-friends/children.webp',vi:'tr\u1EBB em'},
                {w:'classmate',img:'family-and-friends/classmate.webp',vi:'b\u1EA1n c\u00F9ng l\u1EDBp'},
                {w:'cousin',img:'family-and-friends/cousin.webp',vi:'anh/ch\u1ECB/em h\u1ECD'},
                {w:'dad',img:'family-and-friends/dad.webp',vi:'b\u1ED1'},
                {w:'family',img:'family-and-friends/family.webp',vi:'gia \u0111\u00ECnh'},
                {w:'father',img:'family-and-friends/father.webp',vi:'cha'},
                {w:'friend',img:'family-and-friends/friend.webp',vi:'b\u1EA1n'},
                {w:'girl',img:'family-and-friends/girl.webp',vi:'con g\u00E1i'},
                {w:'grandfather',img:'family-and-friends/grandfather.webp',vi:'\u00F4ng'},
                {w:'grandma',img:'family-and-friends/grandma.webp',vi:'b\u00E0'},
                {w:'grandmother',img:'family-and-friends/grandmother.webp',vi:'b\u00E0'},
                {w:'grandpa',img:'family-and-friends/grandpa.webp',vi:'\u00F4ng'},
                {w:'kid',img:'family-and-friends/kid.webp',vi:'\u0111\u1EE9a tr\u1EBB'},
                {w:'live',img:'family-and-friends/live.webp',vi:'s\u1ED1ng'},
                {w:'man',img:'family-and-friends/man.webp',vi:'\u0111\u00E0n \u00F4ng'},
                {w:'mother',img:'family-and-friends/mother.webp',vi:'m\u1EB9'},
                {w:'mum',img:'family-and-friends/mum.webp',vi:'m\u1EB9'},
                {w:'old',img:'family-and-friends/old.webp',vi:'gi\u00E0'},
                {w:'people',img:'family-and-friends/people.webp',vi:'m\u1ECDi ng\u01B0\u1EDDi'},
                {w:'sister',img:'family-and-friends/sister.webp',vi:'ch\u1ECB/em g\u00E1i'},
                {w:'woman',img:'family-and-friends/woman.webp',vi:'ph\u1EE5 n\u1EEF'},
                {w:'young',img:'family-and-friends/young.webp',vi:'tr\u1EBB'}
            ],
            'a1-movers': [
                {w:'aunt',img:'family-and-friends/aunt.webp',vi:'c\u00F4/d\u00EC'},
                {w:'daughter',img:'family-and-friends/daughter.webp',vi:'con g\u00E1i'},
                {w:'granddaughter',img:'family-and-friends/granddaughter.webp',vi:'ch\u00E1u g\u00E1i'},
                {w:'grandparent',img:'family-and-friends/grandparent.webp',vi:'\u00F4ng b\u00E0'},
                {w:'grandson',img:'family-and-friends/grandson.webp',vi:'ch\u00E1u trai'},
                {w:'grown-up',img:'family-and-friends/grown-up.webp',vi:'ng\u01B0\u1EDDi l\u1EDBn'},
                {w:'parent',img:'family-and-friends/parent.webp',vi:'cha m\u1EB9'},
                {w:'son',img:'family-and-friends/son.webp',vi:'con trai'},
                {w:'uncle',img:'family-and-friends/uncle.webp',vi:'ch\u00FA/b\u00E1c'}
            ],
            'a2-flyers': [
                {w:'husband',img:'family-and-friends/husband.webp',vi:'ch\u1ED3ng'},
                {w:'married',img:'family-and-friends/married.webp',vi:'k\u1EBFt h\u00F4n'},
                {w:'surname',img:'family-and-friends/surname.webp',vi:'h\u1ECD'},
                {w:'wife',img:'family-and-friends/wife.webp',vi:'v\u1EE3'}
            ]
        }
    },
    'colours': {
        name: 'Colours', icon: 'fa-palette',
        levels: {
            'pre-a1-starters': [
                {w:'black',img:'colours/black.webp',vi:'\u0111en'},
                {w:'blue',img:'colours/blue.webp',vi:'xanh d\u01B0\u01A1ng'},
                {w:'brown',img:'colours/brown.webp',vi:'n\u00E2u'},
                {w:'colour',img:'colours/colour.webp',vi:'m\u00E0u s\u1EAFc'},
                {w:'grey',img:'colours/grey.webp',vi:'x\u00E1m'},
                {w:'green',img:'colours/green.webp',vi:'xanh l\u00E1'},
                {w:'orange',img:'colours/orange.webp',vi:'cam'},
                {w:'pink',img:'colours/pink.webp',vi:'h\u1ED3ng'},
                {w:'purple',img:'colours/purple.webp',vi:'t\u00EDm'},
                {w:'red',img:'colours/red.webp',vi:'\u0111\u1ECF'},
                {w:'white',img:'colours/white.webp',vi:'tr\u1EAFng'},
                {w:'yellow',img:'colours/yellow.webp',vi:'v\u00E0ng'}
            ],
            'a2-flyers': [
                {w:'gold',img:'colours/gold.webp',vi:'v\u00E0ng kim'},
                {w:'silver',img:'colours/silver.webp',vi:'b\u1EA1c'},
                {w:'spot',img:'colours/spot.webp',vi:'ch\u1EA5m/\u0111\u1ED1m'},
                {w:'spotted',img:'colours/spotted.webp',vi:'c\u00F3 ch\u1EA5m'},
                {w:'stripe',img:'colours/stripe.webp',vi:'s\u1ECDc'},
                {w:'striped',img:'colours/striped.webp',vi:'c\u00F3 s\u1ECDc'}
            ]
        }
    },
    'school': {
        name: 'School', icon: 'fa-school',
        levels: {
            'pre-a1-starters': [
                {w:'alphabet',img:'school/alphabet.webp',vi:'b\u1EA3ng ch\u1EEF c\u00E1i'},
                {w:'answer',img:'school/answer.webp',vi:'c\u00E2u tr\u1EA3 l\u1EDDi'},
                {w:'ask',img:'school/ask.webp',vi:'h\u1ECFi'},
                {w:'board',img:'school/board.webp',vi:'b\u1EA3ng'},
                {w:'book',img:'school/book.webp',vi:'s\u00E1ch'},
                {w:'bookcase',img:'school/bookcase.webp',vi:'t\u1EE7 s\u00E1ch'},
                {w:'class',img:'school/class.webp',vi:'l\u1EDBp'},
                {w:'classroom',img:'school/classroom.webp',vi:'ph\u00F2ng h\u1ECDc'},
                {w:'close',img:'school/close.webp',vi:'\u0111\u00F3ng'},
                {w:'colour',img:'school/colour.webp',vi:'t\u00F4 m\u00E0u'},
                {w:'computer',img:'school/computer.webp',vi:'m\u00E1y t\u00EDnh'},
                {w:'correct',img:'school/correct.webp',vi:'\u0111\u00FAng'},
                {w:'crayon',img:'school/crayon.webp',vi:'b\u00FAt s\u00E1p'},
                {w:'cross',img:'school/cross.webp',vi:'d\u1EA5u ch\u00E9o'},
                {w:'cupboard',img:'school/cupboard.webp',vi:'t\u1EE7'},
                {w:'desk',img:'school/desk.webp',vi:'b\u00E0n'},
                {w:'door',img:'school/door.webp',vi:'c\u1EEDa'},
                {w:'draw',img:'school/draw.webp',vi:'v\u1EBD'},
                {w:'English',img:'school/english.webp',vi:'ti\u1EBFng Anh'},
                {w:'rubber',img:'school/rubber.webp',vi:'c\u1EE5c t\u1EA9y'},
                {w:'example',img:'school/example.webp',vi:'v\u00ED d\u1EE5'},
                {w:'find',img:'school/find.webp',vi:'t\u00ECm'},
                {w:'floor',img:'school/floor.webp',vi:'s\u00E0n'},
                {w:'keyboard',img:'school/keyboard.webp',vi:'b\u00E0n ph\u00EDm'},
                {w:'learn',img:'school/learn.webp',vi:'h\u1ECDc'},
                {w:'lesson',img:'school/lesson.webp',vi:'b\u00E0i h\u1ECDc'},
                {w:'letter',img:'school/letter.webp',vi:'ch\u1EEF c\u00E1i'},
                {w:'line',img:'school/line.webp',vi:'d\u00F2ng'},
                {w:'listen',img:'school/listen.webp',vi:'nghe'},
                {w:'look',img:'school/look.webp',vi:'nh\u00ECn'},
                {w:'mouse',img:'school/mouse.webp',vi:'chu\u1ED9t m\u00E1y t\u00EDnh'},
                {w:'music',img:'school/music.webp',vi:'\u00E2m nh\u1EA1c'},
                {w:'number',img:'school/number.webp',vi:'s\u1ED1'},
                {w:'open',img:'school/open.webp',vi:'m\u1EDF'},
                {w:'page',img:'school/page.webp',vi:'trang'},
                {w:'painting',img:'school/painting.webp',vi:'b\u1EE9c tranh'},
                {w:'paper',img:'school/paper.webp',vi:'gi\u1EA5y'},
                {w:'part',img:'school/part.webp',vi:'ph\u1EA7n'},
                {w:'pen',img:'school/pen.webp',vi:'b\u00FAt m\u1EF1c'},
                {w:'pencil',img:'school/pencil.webp',vi:'b\u00FAt ch\u00EC'},
                {w:'picture',img:'school/picture.webp',vi:'tranh'},
                {w:'playground',img:'school/playground.webp',vi:'s\u00E2n ch\u01A1i'},
                {w:'poster',img:'school/poster.webp',vi:'\u00E1p ph\u00EDch'},
                {w:'question',img:'school/question.webp',vi:'c\u00E2u h\u1ECFi'},
                {w:'read',img:'school/read.webp',vi:'\u0111\u1ECDc'},
                {w:'right',img:'school/right.webp',vi:'\u0111\u00FAng'},
                {w:'ruler',img:'school/ruler.webp',vi:'th\u01B0\u1EDBc'},
                {w:'school',img:'school/school.webp',vi:'tr\u01B0\u1EDDng'},
                {w:'sentence',img:'school/sentence.webp',vi:'c\u00E2u'},
                {w:'sit',img:'school/sit.webp',vi:'ng\u1ED3i'},
                {w:'spell',img:'school/spell.webp',vi:'\u0111\u00E1nh v\u1EA7n'},
                {w:'stand',img:'school/stand.webp',vi:'\u0111\u1EE9ng'},
                {w:'story',img:'school/story.webp',vi:'c\u00E2u chuy\u1EC7n'},
                {w:'teacher',img:'school/teacher.webp',vi:'gi\u00E1o vi\u00EAn'},
                {w:'tell',img:'school/tell.webp',vi:'n\u00F3i/k\u1EC3'},
                {w:'tick',img:'school/tick.webp',vi:'\u0111\u00E1nh d\u1EA5u'},
                {w:'understand',img:'school/understand.webp',vi:'hi\u1EC3u'},
                {w:'wall',img:'school/wall.webp',vi:'t\u01B0\u1EDDng'},
                {w:'window',img:'school/window.webp',vi:'c\u1EEDa s\u1ED5'},
                {w:'word',img:'school/word.webp',vi:'t\u1EEB'},
                {w:'write',img:'school/write.webp',vi:'vi\u1EBFt'}
            ],
            'a1-movers': [
                {w:'break',img:'school/break.webp',vi:'gi\u1EDD ra ch\u01A1i'},
                {w:'homework',img:'school/homework.webp',vi:'b\u00E0i t\u1EADp v\u1EC1 nh\u00E0'},
                {w:'mistake',img:'school/mistake.webp',vi:'l\u1ED7i sai'},
                {w:'teach',img:'school/teach.webp',vi:'d\u1EA1y'},
                {w:'text',img:'school/text.webp',vi:'tin nh\u1EAFn/v\u0103n b\u1EA3n'},
                {w:'website',img:'school/website.webp',vi:'trang web'}
            ],
            'a2-flyers': [
                {w:'art',img:'school/art.webp',vi:'m\u1EF9 thu\u1EADt'},
                {w:'rucksack',img:'school/rucksack.webp',vi:'ba l\u00F4'},
                {w:'bin',img:'school/bin.webp',vi:'th\u00F9ng r\u00E1c'},
                {w:'club',img:'school/club.webp',vi:'c\u00E2u l\u1EA1c b\u1ED9'},
                {w:'college',img:'school/college.webp',vi:'tr\u01B0\u1EDDng cao \u0111\u1EB3ng'},
                {w:'competition',img:'school/competition.webp',vi:'cu\u1ED9c thi'},
                {w:'dictionary',img:'school/dictionary.webp',vi:'t\u1EEB \u0111i\u1EC3n'},
                {w:'flag',img:'school/flag.webp',vi:'c\u1EDD'},
                {w:'geography',img:'school/geography.webp',vi:'\u0111\u1ECBa l\u00FD'},
                {w:'glue',img:'school/glue.webp',vi:'keo d\u00E1n'},
                {w:'group',img:'school/group.webp',vi:'nh\u00F3m'},
                {w:'gym',img:'school/gym.webp',vi:'ph\u00F2ng th\u1EC3 d\u1EE5c'},
                {w:'history',img:'school/history.webp',vi:'l\u1ECBch s\u1EED'},
                {w:'language',img:'school/language.webp',vi:'ng\u00F4n ng\u1EEF'},
                {w:'maths',img:'school/maths.webp',vi:'to\u00E1n'},
                {w:'online',img:'school/online.webp',vi:'tr\u1EF1c tuy\u1EBFn'},
                {w:'project',img:'school/project.webp',vi:'d\u1EF1 \u00E1n'},
                {w:'science',img:'school/science.webp',vi:'khoa h\u1ECDc'},
                {w:'scissors',img:'school/scissors.webp',vi:'k\u00E9o'},
                {w:'screen',img:'school/screen.webp',vi:'m\u00E0n h\u00ECnh'},
                {w:'shelf',img:'school/shelf.webp',vi:'k\u1EC7'},
                {w:'student',img:'school/student.webp',vi:'h\u1ECDc sinh'},
                {w:'study',img:'school/study.webp',vi:'h\u1ECDc'},
                {w:'subject',img:'school/subject.webp',vi:'m\u00F4n h\u1ECDc'},
                {w:'timetable',img:'school/timetable.webp',vi:'th\u1EDDi kh\u00F3a bi\u1EC3u'},
                {w:'university',img:'school/university.webp',vi:'\u0111\u1EA1i h\u1ECDc'}
            ]
        }
    },
    'places-and-directions': {
        name: 'Places & Directions', icon: 'fa-map-location-dot',
        levels: {
            'pre-a1-starters': [
                {w:'behind',img:'places-and-directions/behind.webp',vi:'ph\u00EDa sau'},
                {w:'between',img:'places-and-directions/between.webp',vi:'\u1EDF gi\u1EEFa'},
                {w:'bookshop',img:'places-and-directions/bookshop.webp',vi:'hi\u1EC7u s\u00E1ch'},
                {w:'end',img:'places-and-directions/end.webp',vi:'cu\u1ED1i'},
                {w:'here',img:'places-and-directions/here.webp',vi:'\u1EDF \u0111\u00E2y'},
                {w:'in',img:'places-and-directions/in.webp',vi:'trong'},
                {w:'in front of',img:'places-and-directions/in-front-of.webp',vi:'ph\u00EDa tr\u01B0\u1EDBc'},
                {w:'on',img:'places-and-directions/on.webp',vi:'tr\u00EAn'},
                {w:'park',img:'places-and-directions/park.webp',vi:'c\u00F4ng vi\u00EAn'},
                {w:'playground',img:'places-and-directions/playground.webp',vi:'s\u00E2n ch\u01A1i'},
                {w:'shop',img:'places-and-directions/shop.webp',vi:'c\u1EEDa h\u00E0ng'},
                {w:'street',img:'places-and-directions/street.webp',vi:'\u0111\u01B0\u1EDDng ph\u1ED1'},
                {w:'there',img:'places-and-directions/there.webp',vi:'\u1EDF \u0111\u00F3'},
                {w:'under',img:'places-and-directions/under.webp',vi:'d\u01B0\u1EDBi'},
                {w:'zoo',img:'places-and-directions/zoo.webp',vi:'s\u1EDF th\u00FA'}
            ],
            'a1-movers': [
                {w:'above',img:'places-and-directions/above.webp',vi:'ph\u00EDa tr\u00EAn'},
                {w:'below',img:'places-and-directions/below.webp',vi:'ph\u00EDa d\u01B0\u1EDBi'},
                {w:'building',img:'places-and-directions/building.webp',vi:'t\u00F2a nh\u00E0'},
                {w:'bus station',img:'places-and-directions/bus-station.webp',vi:'b\u1EBFn xe bu\u00FDt'},
                {w:'bus stop',img:'places-and-directions/bus-stop.webp',vi:'tr\u1EA1m xe bu\u00FDt'},
                {w:'caf\u00E9',img:'places-and-directions/cafe.webp',vi:'qu\u00E1n c\u00E0 ph\u00EA'},
                {w:'car park',img:'places-and-directions/car-park.webp',vi:'b\u00E3i \u0111\u1ED7 xe'},
                {w:'centre',img:'places-and-directions/centre.webp',vi:'trung t\u00E2m'},
                {w:'cinema',img:'places-and-directions/cinema.webp',vi:'r\u1EA1p chi\u1EBFu phim'},
                {w:'circle',img:'places-and-directions/circle.webp',vi:'h\u00ECnh tr\u00F2n'},
                {w:'circus',img:'places-and-directions/circus.webp',vi:'r\u1EA1p xi\u1EBFc'},
                {w:'city centre',img:'places-and-directions/city-centre.webp',vi:'trung t\u00E2m th\u00E0nh ph\u1ED1'},
                {w:'farm',img:'places-and-directions/farm.webp',vi:'n\u00F4ng tr\u1EA1i'},
                {w:'funfair',img:'places-and-directions/funfair.webp',vi:'h\u1ED9i ch\u1EE3'},
                {w:'hospital',img:'places-and-directions/hospital.webp',vi:'b\u1EC7nh vi\u1EC7n'},
                {w:'library',img:'places-and-directions/library.webp',vi:'th\u01B0 vi\u1EC7n'},
                {w:'map',img:'places-and-directions/map.webp',vi:'b\u1EA3n \u0111\u1ED3'},
                {w:'market',img:'places-and-directions/market.webp',vi:'ch\u1EE3'},
                {w:'near',img:'places-and-directions/near.webp',vi:'g\u1EA7n'},
                {w:'opposite',img:'places-and-directions/opposite.webp',vi:'\u0111\u1ED1i di\u1EC7n'},
                {w:'place',img:'places-and-directions/place.webp',vi:'n\u01A1i'},
                {w:'shopping centre',img:'places-and-directions/shopping-centre.webp',vi:'trung t\u00E2m mua s\u1EAFm'},
                {w:'sports centre',img:'places-and-directions/sports-centre.webp',vi:'trung t\u00E2m th\u1EC3 thao'},
                {w:'square',img:'places-and-directions/square.webp',vi:'qu\u1EA3ng tr\u01B0\u1EDDng'},
                {w:'station',img:'places-and-directions/station.webp',vi:'ga'},
                {w:'straight',img:'places-and-directions/straight.webp',vi:'th\u1EB3ng'},
                {w:'supermarket',img:'places-and-directions/supermarket.webp',vi:'si\u00EAu th\u1ECB'},
                {w:'swimming pool',img:'places-and-directions/swimming-pool.webp',vi:'h\u1ED3 b\u01A1i'},
                {w:'town centre',img:'places-and-directions/town-centre.webp',vi:'trung t\u00E2m th\u1ECB tr\u1EA5n'}
            ],
            'a2-flyers': [
                {w:'airport',img:'places-and-directions/airport.webp',vi:'s\u00E2n bay'},
                {w:'bank',img:'places-and-directions/bank.webp',vi:'ng\u00E2n h\u00E0ng'},
                {w:'bridge',img:'places-and-directions/bridge.webp',vi:'c\u1EA7u'},
                {w:'castle',img:'places-and-directions/castle.webp',vi:'l\u00E2u \u0111\u00E0i'},
                {w:"chemist's",img:'places-and-directions/chemists.webp',vi:'hi\u1EC7u thu\u1ED1c'},
                {w:'club',img:'places-and-directions/club.webp',vi:'c\u00E2u l\u1EA1c b\u1ED9'},
                {w:'college',img:'places-and-directions/college.webp',vi:'tr\u01B0\u1EDDng cao \u0111\u1EB3ng'},
                {w:'corner',img:'places-and-directions/corner.webp',vi:'g\u00F3c'},
                {w:'east',img:'places-and-directions/east.webp',vi:'ph\u00EDa \u0111\u00F4ng'},
                {w:'factory',img:'places-and-directions/factory.webp',vi:'nh\u00E0 m\u00E1y'},
                {w:'fire station',img:'places-and-directions/fire-station.webp',vi:'tr\u1EA1m c\u1EE9u h\u1ECFa'},
                {w:'front',img:'places-and-directions/front.webp',vi:'ph\u00EDa tr\u01B0\u1EDBc'},
                {w:'get to',img:'places-and-directions/get-to.webp',vi:'\u0111\u1EBFn'},
                {w:'hotel',img:'places-and-directions/hotel.webp',vi:'kh\u00E1ch s\u1EA1n'},
                {w:'kilometre',img:'places-and-directions/kilometre.webp',vi:'ki-l\u00F4-m\u00E9t'},
                {w:'left',img:'places-and-directions/left.webp',vi:'b\u00EAn tr\u00E1i'},
                {w:'London',img:'places-and-directions/london.webp',vi:'Lu\u00E2n \u0110\u00F4n'},
                {w:'middle',img:'places-and-directions/middle.webp',vi:'gi\u1EEFa'},
                {w:'museum',img:'places-and-directions/museum.webp',vi:'b\u1EA3o t\u00E0ng'},
                {w:'north',img:'places-and-directions/north.webp',vi:'ph\u00EDa b\u1EAFc'},
                {w:'over',img:'places-and-directions/over.webp',vi:'qua/b\u00EAn kia'},
                {w:'path',img:'places-and-directions/path.webp',vi:'con \u0111\u01B0\u1EDDng'},
                {w:'police station',img:'places-and-directions/police-station.webp',vi:'\u0111\u1ED3n c\u1EA3nh s\u00E1t'},
                {w:'post office',img:'places-and-directions/post-office.webp',vi:'b\u01B0u \u0111i\u1EC7n'},
                {w:'restaurant',img:'places-and-directions/restaurant.webp',vi:'nh\u00E0 h\u00E0ng'},
                {w:'right',img:'places-and-directions/right.webp',vi:'b\u00EAn ph\u1EA3i'},
                {w:'skyscraper',img:'places-and-directions/skyscraper.webp',vi:'t\u00F2a nh\u00E0 ch\u1ECDc tr\u1EDDi'},
                {w:'south',img:'places-and-directions/south.webp',vi:'ph\u00EDa nam'},
                {w:'stadium',img:'places-and-directions/stadium.webp',vi:'s\u00E2n v\u1EADn \u0111\u1ED9ng'},
                {w:'straight on',img:'places-and-directions/straight-on.webp',vi:'\u0111i th\u1EB3ng'},
                {w:'theatre',img:'places-and-directions/theatre.webp',vi:'nh\u00E0 h\u00E1t'},
                {w:'university',img:'places-and-directions/university.webp',vi:'\u0111\u1EA1i h\u1ECDc'},
                {w:'way',img:'places-and-directions/way.webp',vi:'\u0111\u01B0\u1EDDng/l\u1ED1i'},
                {w:'west',img:'places-and-directions/west.webp',vi:'ph\u00EDa t\u00E2y'}
            ]
        }
    },
    'materials': {
        name: 'Materials', icon: 'fa-cube',
        levels: {
            'pre-a1-starters': [
                {w:'paper',img:'materials/paper.webp',vi:'gi\u1EA5y'}
            ],
            'a2-flyers': [
                {w:'card',img:'materials/card.webp',vi:'b\u00ECa/th\u1EBB'},
                {w:'glass',img:'materials/glass.webp',vi:'th\u1EE7y tinh'},
                {w:'gold',img:'materials/gold.webp',vi:'v\u00E0ng'},
                {w:'metal',img:'materials/metal.webp',vi:'kim lo\u1EA1i'},
                {w:'plastic',img:'materials/plastic.webp',vi:'nh\u1EF1a'},
                {w:'silver',img:'materials/silver.webp',vi:'b\u1EA1c'},
                {w:'wood',img:'materials/wood.webp',vi:'g\u1ED7'},
                {w:'wool',img:'materials/wool.webp',vi:'len'}
            ]
        }
    },
    'the-home': {
        name: 'The Home', icon: 'fa-house',
        levels: {
            'pre-a1-starters': [
                {w:'flat',img:'the-home/flat.webp',vi:'c\u0103n h\u1ED9'},
                {w:'armchair',img:'the-home/armchair.webp',vi:'gh\u1EBF b\u00E0nh'},
                {w:'bath',img:'the-home/bath.webp',vi:'b\u1ED3n t\u1EAFm'},
                {w:'bathroom',img:'the-home/bathroom.webp',vi:'ph\u00F2ng t\u1EAFm'},
                {w:'bed',img:'the-home/bed.webp',vi:'gi\u01B0\u1EDDng'},
                {w:'bedroom',img:'the-home/bedroom.webp',vi:'ph\u00F2ng ng\u1EE7'},
                {w:'bookcase',img:'the-home/bookcase.webp',vi:'t\u1EE7 s\u00E1ch'},
                {w:'box',img:'the-home/box.webp',vi:'h\u1ED9p'},
                {w:'camera',img:'the-home/camera.webp',vi:'m\u00E1y \u1EA3nh'},
                {w:'chair',img:'the-home/chair.webp',vi:'gh\u1EBF'},
                {w:'clock',img:'the-home/clock.webp',vi:'\u0111\u1ED3ng h\u1ED3'},
                {w:'computer',img:'the-home/computer.webp',vi:'m\u00E1y t\u00EDnh'},
                {w:'cupboard',img:'the-home/cupboard.webp',vi:'t\u1EE7'},
                {w:'desk',img:'the-home/desk.webp',vi:'b\u00E0n'},
                {w:'dining room',img:'the-home/dining-room.webp',vi:'ph\u00F2ng \u0103n'},
                {w:'doll',img:'the-home/doll.webp',vi:'b\u00FAp b\u00EA'},
                {w:'door',img:'the-home/door.webp',vi:'c\u1EEDa'},
                {w:'flower',img:'the-home/flower.webp',vi:'hoa'},
                {w:'garden',img:'the-home/garden.webp',vi:'v\u01B0\u1EDDn'},
                {w:'hall',img:'the-home/hall.webp',vi:'s\u1EA3nh'},
                {w:'home',img:'the-home/home.webp',vi:'nh\u00E0'},
                {w:'house',img:'the-home/house.webp',vi:'ng\u00F4i nh\u00E0'},
                {w:'kitchen',img:'the-home/kitchen.webp',vi:'b\u1EBFp'},
                {w:'lamp',img:'the-home/lamp.webp',vi:'\u0111\u00E8n'},
                {w:'living room',img:'the-home/living-room.webp',vi:'ph\u00F2ng kh\u00E1ch'},
                {w:'mat',img:'the-home/mat.webp',vi:'th\u1EA3m'},
                {w:'mirror',img:'the-home/mirror.webp',vi:'g\u01B0\u01A1ng'},
                {w:'phone',img:'the-home/phone.webp',vi:'\u0111i\u1EC7n tho\u1EA1i'},
                {w:'picture',img:'the-home/picture.webp',vi:'tranh'},
                {w:'radio',img:'the-home/radio.webp',vi:'\u0111\u00E0i'},
                {w:'room',img:'the-home/room.webp',vi:'ph\u00F2ng'},
                {w:'rug',img:'the-home/rug.webp',vi:'th\u1EA3m'},
                {w:'sleep',img:'the-home/sleep.webp',vi:'ng\u1EE7'},
                {w:'sofa',img:'the-home/sofa.webp',vi:'gh\u1EBF sofa'},
                {w:'table',img:'the-home/table.webp',vi:'b\u00E0n'},
                {w:'television',img:'the-home/television.webp',vi:'tivi'},
                {w:'toy',img:'the-home/toy.webp',vi:'\u0111\u1ED3 ch\u01A1i'},
                {w:'tree',img:'the-home/tree.webp',vi:'c\u00E2y'},
                {w:'wall',img:'the-home/wall.webp',vi:'t\u01B0\u1EDDng'},
                {w:'watch',img:'the-home/watch.webp',vi:'\u0111\u1ED3ng h\u1ED3 \u0111eo tay'},
                {w:'window',img:'the-home/window.webp',vi:'c\u1EEDa s\u1ED5'}
            ],
            'a1-movers': [
                {w:'address',img:'the-home/address.webp',vi:'\u0111\u1ECBa ch\u1EC9'},
                {w:'balcony',img:'the-home/balcony.webp',vi:'ban c\u00F4ng'},
                {w:'basement',img:'the-home/basement.webp',vi:'t\u1EA7ng h\u1EA7m'},
                {w:'blanket',img:'the-home/blanket.webp',vi:'ch\u0103n'},
                {w:'downstairs',img:'the-home/downstairs.webp',vi:'t\u1EA7ng d\u01B0\u1EDBi'},
                {w:'dream',img:'the-home/dream.webp',vi:'gi\u1EA5c m\u01A1'},
                {w:'floor',img:'the-home/floor.webp',vi:'t\u1EA7ng/s\u00E0n'},
                {w:'internet',img:'the-home/internet.webp',vi:'internet'},
                {w:'lift',img:'the-home/lift.webp',vi:'thang m\u00E1y'},
                {w:'message',img:'the-home/message.webp',vi:'tin nh\u1EAFn'},
                {w:'roof',img:'the-home/roof.webp',vi:'m\u00E1i nh\u00E0'},
                {w:'seat',img:'the-home/seat.webp',vi:'gh\u1EBF ng\u1ED3i'},
                {w:'shower',img:'the-home/shower.webp',vi:'v\u00F2i sen'},
                {w:'stairs',img:'the-home/stairs.webp',vi:'c\u1EA7u thang'},
                {w:'toothbrush',img:'the-home/toothbrush.webp',vi:'b\u00E0n ch\u1EA3i \u0111\u00E1nh r\u0103ng'},
                {w:'toothpaste',img:'the-home/toothpaste.webp',vi:'kem \u0111\u00E1nh r\u0103ng'},
                {w:'towel',img:'the-home/towel.webp',vi:'kh\u0103n t\u1EAFm'},
                {w:'upstairs',img:'the-home/upstairs.webp',vi:'t\u1EA7ng tr\u00EAn'},
                {w:'wash',img:'the-home/wash.webp',vi:'r\u1EEDa'}
            ],
            'a2-flyers': [
                {w:'brush',img:'the-home/brush.webp',vi:'b\u00E0n ch\u1EA3i'},
                {w:'comb',img:'the-home/comb.webp',vi:'l\u01B0\u1EE3c'},
                {w:'cooker',img:'the-home/cooker.webp',vi:'b\u1EBFp l\u00F2'},
                {w:'cushion',img:'the-home/cushion.webp',vi:'\u0111\u1EC7m/g\u1ED1i'},
                {w:'diary',img:'the-home/diary.webp',vi:'nh\u1EADt k\u00FD'},
                {w:'entrance',img:'the-home/entrance.webp',vi:'l\u1ED1i v\u00E0o'},
                {w:'envelope',img:'the-home/envelope.webp',vi:'phong b\u00EC'},
                {w:'fridge',img:'the-home/fridge.webp',vi:'t\u1EE7 l\u1EA1nh'},
                {w:'gate',img:'the-home/gate.webp',vi:'c\u1ED5ng'},
                {w:'key',img:'the-home/key.webp',vi:'ch\u00ECa kh\u00F3a'},
                {w:'letter',img:'the-home/letter-mail.webp',vi:'th\u01B0'},
                {w:'oven',img:'the-home/oven.webp',vi:'l\u00F2 n\u01B0\u1EDBng'},
                {w:'screen',img:'the-home/screen.webp',vi:'m\u00E0n h\u00ECnh'},
                {w:'shampoo',img:'the-home/shampoo.webp',vi:'d\u1EA7u g\u1ED9i'},
                {w:'shelf',img:'the-home/shelf.webp',vi:'k\u1EC7'},
                {w:'soap',img:'the-home/soap.webp',vi:'x\u00E0 ph\u00F2ng'},
                {w:'stamp',img:'the-home/stamp.webp',vi:'tem'},
                {w:'step',img:'the-home/step.webp',vi:'b\u1EADc thang'},
                {w:'swing',img:'the-home/swing.webp',vi:'x\u00EDch \u0111u'},
                {w:'telephone',img:'the-home/telephone.webp',vi:'\u0111i\u1EC7n tho\u1EA1i'}
            ]
        }
    },
    'names': {
        name: 'Names', icon: 'fa-id-badge',
        levels: {
            'pre-a1-starters': [
                {w:'Alex',hint:'boy',vi:'t\u00EAn con trai'},
                {w:'Alice',hint:'girl',vi:'t\u00EAn con g\u00E1i'},
                {w:'Anna',hint:'girl',vi:'t\u00EAn con g\u00E1i'},
                {w:'Ben',hint:'boy',vi:'t\u00EAn con trai'},
                {w:'Bill',hint:'boy',vi:'t\u00EAn con trai'},
                {w:'Dan',hint:'boy',vi:'t\u00EAn con trai'},
                {w:'Eva',hint:'girl',vi:'t\u00EAn con g\u00E1i'},
                {w:'Grace',hint:'girl',vi:'t\u00EAn con g\u00E1i'},
                {w:'Hugo',hint:'boy',vi:'t\u00EAn con trai'},
                {w:'Jill',hint:'girl',vi:'t\u00EAn con g\u00E1i'},
                {w:'Kim',hint:'girl',vi:'t\u00EAn con g\u00E1i'},
                {w:'Lucy',hint:'girl',vi:'t\u00EAn con g\u00E1i'},
                {w:'Mark',hint:'boy',vi:'t\u00EAn con trai'},
                {w:'Matt',hint:'boy',vi:'t\u00EAn con trai'},
                {w:'May',hint:'girl',vi:'t\u00EAn con g\u00E1i'},
                {w:'Nick',hint:'boy',vi:'t\u00EAn con trai'},
                {w:'Pat',hint:'boy',vi:'t\u00EAn con trai'},
                {w:'Sam',hint:'boy',vi:'t\u00EAn con trai'},
                {w:'Sue',hint:'girl',vi:'t\u00EAn con g\u00E1i'},
                {w:'Tom',hint:'boy',vi:'t\u00EAn con trai'}
            ],
            'a1-movers': [
                {w:'Charlie',hint:'boy',vi:'t\u00EAn con trai'},
                {w:'Clare',hint:'girl',vi:'t\u00EAn con g\u00E1i'},
                {w:'Daisy',hint:'girl',vi:'t\u00EAn con g\u00E1i'},
                {w:'Fred',hint:'boy',vi:'t\u00EAn con trai'},
                {w:'Jack',hint:'boy',vi:'t\u00EAn con trai'},
                {w:'Jane',hint:'girl',vi:'t\u00EAn con g\u00E1i'},
                {w:'Jim',hint:'boy',vi:'t\u00EAn con trai'},
                {w:'Julia',hint:'girl',vi:'t\u00EAn con g\u00E1i'},
                {w:'Lily',hint:'girl',vi:'t\u00EAn con g\u00E1i'},
                {w:'Mary',hint:'girl',vi:'t\u00EAn con g\u00E1i'},
                {w:'Paul',hint:'boy',vi:'t\u00EAn con trai'},
                {w:'Peter',hint:'boy',vi:'t\u00EAn con trai'},
                {w:'Sally',hint:'girl',vi:'t\u00EAn con g\u00E1i'},
                {w:'Vicky',hint:'girl',vi:'t\u00EAn con g\u00E1i'},
                {w:'Zoe',hint:'girl',vi:'t\u00EAn con g\u00E1i'}
            ],
            'a2-flyers': [
                {w:'Betty',hint:'girl',vi:'t\u00EAn con g\u00E1i'},
                {w:'David',hint:'boy',vi:'t\u00EAn con trai'},
                {w:'Emma',hint:'girl',vi:'t\u00EAn con g\u00E1i'},
                {w:'Frank',hint:'boy',vi:'t\u00EAn con trai'},
                {w:'George',hint:'boy',vi:'t\u00EAn con trai'},
                {w:'Harry',hint:'boy',vi:'t\u00EAn con trai'},
                {w:'Helen',hint:'girl',vi:'t\u00EAn con g\u00E1i'},
                {w:'Holly',hint:'girl',vi:'t\u00EAn con g\u00E1i'},
                {w:'Katy',hint:'girl',vi:'t\u00EAn con g\u00E1i'},
                {w:'Michael',hint:'boy',vi:'t\u00EAn con trai'},
                {w:'Oliver',hint:'boy',vi:'t\u00EAn con trai'},
                {w:'Richard',hint:'boy',vi:'t\u00EAn con trai'},
                {w:'Robert',hint:'boy',vi:'t\u00EAn con trai'},
                {w:'Sarah',hint:'girl',vi:'t\u00EAn con g\u00E1i'},
                {w:'Sophia',hint:'girl',vi:'t\u00EAn con g\u00E1i'},
                {w:'William',hint:'boy',vi:'t\u00EAn con trai'}
            ]
        }
    },
    'sports-leisure': {
        name: 'Sports & Leisure', icon: 'fa-futbol',
        levels: {
            'pre-a1-starters': [
                {w:'badminton',img:'sports-leisure/badminton.webp',vi:'cầu lông'},
                {w:'ball',img:'sports-leisure/ball.webp',vi:'quả bóng'},
                {w:'baseball',img:'sports-leisure/baseball.webp',vi:'bóng chày'},
                {w:'basketball',img:'sports-leisure/basketball.webp',vi:'bóng rổ'},
                {w:'bat (sports equipment)',img:'sports-leisure/bat-sports-equipment.webp',vi:'cây vợt'},
                {w:'beach',img:'sports-leisure/beach.webp',vi:'bãi biển'},
                {w:'bike',img:'sports-leisure/bike.webp',vi:'xe đạp'},
                {w:'boat',img:'sports-leisure/boat.webp',vi:'thuyền'},
                {w:'book',img:'sports-leisure/book.webp',vi:'sách'},
                {w:'bounce',img:'sports-leisure/bounce.webp',vi:'nảy'},
                {w:'camera',img:'sports-leisure/camera.webp',vi:'máy ảnh'},
                {w:'catch',img:'sports-leisure/catch.webp',vi:'bắt'},
                {w:'doll',img:'sports-leisure/doll.webp',vi:'búp bê'},
                {w:'draw',img:'sports-leisure/draw.webp',vi:'vẽ'},
                {w:'drawing',img:'sports-leisure/drawing.webp',vi:'bức vẽ'},
                {w:'drive',img:'sports-leisure/drive.webp',vi:'lái xe'},
                {w:'enjoy',img:'sports-leisure/enjoy.webp',vi:'thưởng thức'},
                {w:'favourite',img:'sports-leisure/favourite.webp',vi:'yêu thích'},
                {w:'fishing',img:'sports-leisure/fishing.webp',vi:'câu cá'},
                {w:'fly',img:'sports-leisure/fly.webp',vi:'bay'},
                {w:'football',img:'sports-leisure/football.webp',vi:'bóng đá'},
                {w:'game',img:'sports-leisure/game.webp',vi:'trò chơi'},
                {w:'guitar',img:'sports-leisure/guitar.webp',vi:'đàn ghi-ta'},
                {w:'hobby',img:'sports-leisure/hobby.webp',vi:'sở thích'},
                {w:'hockey',img:'sports-leisure/hockey.webp',vi:'khúc côn cầu'},
                {w:'jump',img:'sports-leisure/jump.webp',vi:'nhảy'},
                {w:'kick',img:'sports-leisure/kick.webp',vi:'đá'},
                {w:'kite',img:'sports-leisure/kite.webp',vi:'diều'},
                {w:'listen',img:'sports-leisure/listen.webp',vi:'nghe'},
                {w:'music',img:'sports-leisure/music.webp',vi:'âm nhạc'},
                {w:'photo',img:'sports-leisure/photo.webp',vi:'ảnh'},
                {w:'piano',img:'sports-leisure/piano.webp',vi:'đàn piano'},
                {w:'picture',img:'sports-leisure/picture.webp',vi:'bức tranh'},
                {w:'play',img:'sports-leisure/play.webp',vi:'chơi'},
                {w:'radio',img:'sports-leisure/radio.webp',vi:'đài'},
                {w:'read',img:'sports-leisure/read.webp',vi:'đọc'},
                {w:'ride',img:'sports-leisure/ride.webp',vi:'cưỡi/đi'},
                {w:'run',img:'sports-leisure/run.webp',vi:'chạy'},
                {w:'sing',img:'sports-leisure/sing.webp',vi:'hát'},
                {w:'skateboard',img:'sports-leisure/skateboard.webp',vi:'ván trượt'},
                {w:'skateboarding',img:'sports-leisure/skateboarding.webp',vi:'trượt ván'},
                {w:'song',img:'sports-leisure/song.webp',vi:'bài hát'},
                {w:'sport',img:'sports-leisure/sport.webp',vi:'thể thao'},
                {w:'story',img:'sports-leisure/story.webp',vi:'câu chuyện'},
                {w:'swim',img:'sports-leisure/swim.webp',vi:'bơi'},
                {w:'table tennis',img:'sports-leisure/table-tennis.webp',vi:'bóng bàn'},
                {w:'take a photo/picture',img:'sports-leisure/take-a-photo-picture.webp',vi:'chụp ảnh'},
                {w:'television/TV',img:'sports-leisure/television-tv.webp',vi:'ti vi'},
                {w:'tennis',img:'sports-leisure/tennis.webp',vi:'quần vợt'},
                {w:'tennis racket',img:'sports-leisure/tennis-racket.webp',vi:'vợt tennis'},
                {w:'throw',img:'sports-leisure/throw.webp',vi:'ném'},
                {w:'toy',img:'sports-leisure/toy.webp',vi:'đồ chơi'},
                {w:'walk',img:'sports-leisure/walk.webp',vi:'đi bộ'},
                {w:'watch',img:'sports-leisure/watch.webp',vi:'xem'}
            ],
            'a1-movers': [
                {w:'band (music)',img:'sports-leisure/band-music.webp',vi:'ban nhạc'},
                {w:'CD',img:'sports-leisure/cd.webp',vi:'đĩa CD'},
                {w:'cinema',img:'sports-leisure/cinema.webp',vi:'rạp phim'},
                {w:'comic',img:'sports-leisure/comic.webp',vi:'truyện tranh'},
                {w:'comic book',img:'sports-leisure/comic-book.webp',vi:'truyện tranh'},
                {w:'dance',img:'sports-leisure/dance.webp',vi:'nhảy múa'},
                {w:'drive',img:'sports-leisure/drive.webp',vi:'lái xe'},
                {w:'DVD',img:'sports-leisure/dvd.webp',vi:'đĩa DVD'},
                {w:'email',img:'sports-leisure/email.webp',vi:'thư điện tử'},
                {w:'film',img:'sports-leisure/film.webp',vi:'phim'},
                {w:'fish',img:'sports-leisure/fish.webp',vi:'câu cá'},
                {w:'go shopping',img:'sports-leisure/go-shopping.webp',vi:'đi mua sắm'},
                {w:'goal',img:'sports-leisure/goal.webp',vi:'bàn thắng'},
                {w:'holiday',img:'sports-leisure/holiday.webp',vi:'kỳ nghỉ'},
                {w:'hop',img:'sports-leisure/hop.webp',vi:'nhảy lò'},
                {w:'ice skates',img:'sports-leisure/ice-skates.webp',vi:'giày trượt băng'},
                {w:'ice skating',img:'sports-leisure/ice-skating.webp',vi:'trượt băng'},
                {w:'kick',img:'sports-leisure/kick.webp',vi:'đá'},
                {w:'net',img:'sports-leisure/net.webp',vi:'lưới'},
                {w:'party',img:'sports-leisure/party.webp',vi:'bữa tiệc'},
                {w:'player',img:'sports-leisure/player.webp',vi:'cầu thủ'},
                {w:'pool',img:'sports-leisure/pool.webp',vi:'hồ bơi'},
                {w:'practice',img:'sports-leisure/practice.webp',vi:'luyện tập'},
                {w:'practise',img:'sports-leisure/practise.webp',vi:'luyện tập'},
                {w:'present',img:'sports-leisure/present.webp',vi:'quà tặng'},
                {w:'ride',img:'sports-leisure/ride.webp',vi:'cưỡi/đi'},
                {w:'roller skates',img:'sports-leisure/roller-skates.webp',vi:'giày patin'},
                {w:'roller skating',img:'sports-leisure/roller-skating.webp',vi:'trượt patin'},
                {w:'sail',img:'sports-leisure/sail.webp',vi:'chèo thuyền'},
                {w:'score',img:'sports-leisure/score.webp',vi:'ghi bàn'},
                {w:'skate',img:'sports-leisure/skate.webp',vi:'trượt'},
                {w:'skip',img:'sports-leisure/skip.webp',vi:'nhảy dây'},
                {w:'sports centre',img:'sports-leisure/sports-centre.webp',vi:'trung tâm thể thao'},
                {w:'swim',img:'sports-leisure/swim.webp',vi:'bơi'},
                {w:'swimming pool',img:'sports-leisure/swimming-pool.webp',vi:'hồ bơi'},
                {w:'text',img:'sports-leisure/text.webp',vi:'nhắn tin'},
                {w:'towel',img:'sports-leisure/towel.webp',vi:'khăn tắm'},
                {w:'video',img:'sports-leisure/video.webp',vi:'video'},
                {w:'walk',img:'sports-leisure/walk.webp',vi:'đi bộ'}
            ],
            'a2-flyers': [
                {w:'rucksack',img:'sports-leisure/rucksack.webp',vi:'ba lô'},
                {w:'cartoon',img:'sports-leisure/cartoon.webp',vi:'phim hoạt hình'},
                {w:'channel',img:'sports-leisure/channel.webp',vi:'kênh'},
                {w:'chess',img:'sports-leisure/chess.webp',vi:'cờ vua'},
                {w:'collect',img:'sports-leisure/collect.webp',vi:'sưu tầm'},
                {w:'concert',img:'sports-leisure/concert.webp',vi:'buổi hòa nhạc'},
                {w:'diary',img:'sports-leisure/diary.webp',vi:'nhật ký'},
                {w:'drum',img:'sports-leisure/drum.webp',vi:'trống'},
                {w:'festival',img:'sports-leisure/festival.webp',vi:'lễ hội'},
                {w:'torch',img:'sports-leisure/torch.webp',vi:'đèn pin'},
                {w:'golf',img:'sports-leisure/golf.webp',vi:'golf'},
                {w:'hotel',img:'sports-leisure/hotel.webp',vi:'khách sạn'},
                {w:'instrument',img:'sports-leisure/instrument.webp',vi:'nhạc cụ'},
                {w:'invitation',img:'sports-leisure/invitation.webp',vi:'lời mời'},
                {w:'join (a club)',img:'sports-leisure/join-a-club.webp',vi:'tham gia (câu lạc bộ)'},
                {w:'magazine',img:'sports-leisure/magazine.webp',vi:'tạp chí'},
                {w:'match (football)',img:'sports-leisure/match-football.webp',vi:'trận đấu'},
                {w:'meet',img:'sports-leisure/meet.webp',vi:'gặp'},
                {w:'member',img:'sports-leisure/member.webp',vi:'thành viên'},
                {w:'online',img:'sports-leisure/online.webp',vi:'trực tuyến'},
                {w:'pop music',img:'sports-leisure/pop-music.webp',vi:'nhạc pop'},
                {w:'prize',img:'sports-leisure/prize.webp',vi:'giải thưởng'},
                {w:'programme',img:'sports-leisure/programme.webp',vi:'chương trình'},
                {w:'puzzle',img:'sports-leisure/puzzle.webp',vi:'câu đố'},
                {w:'pyramid',img:'sports-leisure/pyramid.webp',vi:'kim tự tháp'},
                {w:'quiz',img:'sports-leisure/quiz.webp',vi:'câu đố'},
                {w:'race',img:'sports-leisure/race.webp',vi:'cuộc đua'},
                {w:'rock music',img:'sports-leisure/rock-music.webp',vi:'nhạc rock'},
                {w:'score',img:'sports-leisure/score.webp',vi:'ghi bàn'},
                {w:'ski',img:'sports-leisure/ski.webp',vi:'trượt tuyết'},
                {w:'sledge',img:'sports-leisure/sledge.webp',vi:'xe trượt tuyết'},
                {w:'snowball',img:'sports-leisure/snowball.webp',vi:'quả cầu tuyết'},
                {w:'snowboard',img:'sports-leisure/snowboard.webp',vi:'ván trượt tuyết'},
                {w:'snowboarding',img:'sports-leisure/snowboarding.webp',vi:'trượt tuyết'},
                {w:'snowman',img:'sports-leisure/snowman.webp',vi:'người tuyết'},
                {w:'stage (theatre)',img:'sports-leisure/stage-theatre.webp',vi:'sân khấu'},
                {w:'suitcase',img:'sports-leisure/suitcase.webp',vi:'vali'},
                {w:'swing',img:'sports-leisure/swing.webp',vi:'xích đu'},
                {w:'team',img:'sports-leisure/team.webp',vi:'đội'},
                {w:'tent',img:'sports-leisure/tent.webp',vi:'lều'},
                {w:'tune',img:'sports-leisure/tune.webp',vi:'giai điệu'},
                {w:'tyre',img:'sports-leisure/tyre.webp',vi:'lốp xe'},
                {w:'umbrella',img:'sports-leisure/umbrella.webp',vi:'ô/dù'},
                {w:'violin',img:'sports-leisure/violin.webp',vi:'đàn vi cầm'},
                {w:'volleyball',img:'sports-leisure/volleyball.webp',vi:'bóng chuyền'},
                {w:'winner',img:'sports-leisure/winner.webp',vi:'người thắng'}
            ]
        }
    },
    'time': {
        name: 'Time', icon: 'fa-clock',
        levels: {
            'pre-a1-starters': [
                {w:'afternoon',img:'time/afternoon.webp',vi:'buổi chiều'},
                {w:'birthday',img:'time/birthday.webp',vi:'sinh nhật'},
                {w:'clock',img:'time/clock.webp',vi:'đồng hồ'},
                {w:'day',img:'time/day.webp',vi:'ngày'},
                {w:'evening',img:'time/evening.webp',vi:'buổi tối'},
                {w:'in',img:'time/in.webp',vi:'trong'},
                {w:'morning',img:'time/morning.webp',vi:'buổi sáng'},
                {w:'night',img:'time/night.webp',vi:'đêm'},
                {w:'today',img:'time/today.webp',vi:'hôm nay'},
                {w:'watch',img:'time/watch.webp',vi:'xem'},
                {w:'year',img:'time/year.webp',vi:'năm'}
            ],
            'a1-movers': [
                {w:'after',img:'time/after.webp',vi:'sau'},
                {w:'always',img:'time/always.webp',vi:'luôn luôn'},
                {w:'before',img:'time/before.webp',vi:'trước'},
                {w:'every',img:'time/every.webp',vi:'mỗi'},
                {w:'never',img:'time/never.webp',vi:'không bao giờ'},
                {w:"o'clock",img:'time/o-clock.webp',vi:'giờ'},
                {w:'sometimes',img:'time/sometimes.webp',vi:'thỉnh thoảng'},
                {w:'week',img:'time/week.webp',vi:'tuần'},
                {w:'weekend',img:'time/weekend.webp',vi:'cuối tuần'},
                {w:'yesterday',img:'time/yesterday.webp',vi:'hôm qua'},
                {w:'Monday',img:'time/monday.webp',vi:'thứ Hai'},
                {w:'Tuesday',img:'time/tuesday.webp',vi:'thứ Ba'},
                {w:'Wednesday',img:'time/wednesday.webp',vi:'thứ Tư'},
                {w:'Thursday',img:'time/thursday.webp',vi:'thứ Năm'},
                {w:'Friday',img:'time/friday.webp',vi:'thứ Sáu'},
                {w:'Saturday',img:'time/saturday.webp',vi:'thứ Bảy'},
                {w:'Sunday',img:'time/sunday.webp',vi:'Chủ nhật'}
            ],
            'a2-flyers': [
                {w:'a.m.',img:'time/a-m.webp',vi:'sáng'},
                {w:'after',img:'time/after.webp',vi:'sau'},
                {w:'ago',img:'time/ago.webp',vi:'trước đây'},
                {w:'autumn',img:'time/autumn.webp',vi:'mùa thu'},
                {w:'before',img:'time/before.webp',vi:'trước'},
                {w:'calendar',img:'time/calendar.webp',vi:'lịch'},
                {w:'century',img:'time/century.webp',vi:'thế kỉ'},
                {w:'date (time)',img:'time/date-time.webp',vi:'ngày tháng'},
                {w:'early',img:'time/early.webp',vi:'sớm'},
                {w:'end',img:'time/end.webp',vi:'kết thúc'},
                {w:'future',img:'time/future.webp',vi:'tương lai'},
                {w:'hour',img:'time/hour.webp',vi:'giờ'},
                {w:'how long',img:'time/how-long.webp',vi:'bao lâu'},
                {w:'late',img:'time/late.webp',vi:'muộn'},
                {w:'later',img:'time/later.webp',vi:'sau đó'},
                {w:'midday',img:'time/midday.webp',vi:'giữa trưa'},
                {w:'midnight',img:'time/midnight.webp',vi:'nửa đêm'},
                {w:'minute',img:'time/minute.webp',vi:'phút'},
                {w:'month',img:'time/month.webp',vi:'tháng'},
                {w:'p.m.',img:'time/p-m.webp',vi:'chiều/tối'},
                {w:'past',img:'time/past.webp',vi:'qua'},
                {w:'quarter',img:'time/quarter.webp',vi:'một phần tư'},
                {w:'spring',img:'time/spring.webp',vi:'mùa xuân'},
                {w:'summer',img:'time/summer.webp',vi:'mùa hè'},
                {w:'time',img:'time/time.webp',vi:'thời gian'},
                {w:'tomorrow',img:'time/tomorrow.webp',vi:'ngày mai'},
                {w:'tonight',img:'time/tonight.webp',vi:'tối nay'},
                {w:'winter',img:'time/winter.webp',vi:'mùa đông'},
                {w:'January',img:'time/january.webp',vi:'tháng Một'},
                {w:'February',img:'time/february.webp',vi:'tháng Hai'},
                {w:'March',img:'time/march.webp',vi:'tháng Ba'},
                {w:'April',img:'time/april.webp',vi:'tháng Tư'},
                {w:'May',img:'time/may.webp',vi:'tháng Năm'},
                {w:'June',img:'time/june.webp',vi:'tháng Sáu'},
                {w:'July',img:'time/july.webp',vi:'tháng Bảy'},
                {w:'August',img:'time/august.webp',vi:'tháng Tám'},
                {w:'September',img:'time/september.webp',vi:'tháng Chín'},
                {w:'October',img:'time/october.webp',vi:'tháng Mười'},
                {w:'November',img:'time/november.webp',vi:'tháng Mười Một'},
                {w:'December',img:'time/december.webp',vi:'tháng Mười Hai'}
            ]
        }
    },
    'toys': {
        name: 'Toys', icon: 'fa-puzzle-piece',
        levels: {
            'pre-a1-starters': [
                {w:'alien',img:'toys/alien.webp',vi:'người ngoài hành tinh'},
                {w:'ball',img:'toys/ball.webp',vi:'quả bóng'},
                {w:'balloon',img:'toys/balloon.webp',vi:'bóng bay'},
                {w:'baseball',img:'toys/baseball.webp',vi:'bóng chày'},
                {w:'basketball',img:'toys/basketball.webp',vi:'bóng rổ'},
                {w:'bike',img:'toys/bike.webp',vi:'xe đạp'},
                {w:'board game',img:'toys/board-game.webp',vi:'trò chơi bàn cờ'},
                {w:'boat',img:'toys/boat.webp',vi:'thuyền'},
                {w:'car',img:'toys/car.webp',vi:'xe hơi'},
                {w:'doll',img:'toys/doll.webp',vi:'búp bê'},
                {w:'football',img:'toys/football.webp',vi:'bóng đá'},
                {w:'game',img:'toys/game.webp',vi:'trò chơi'},
                {w:'helicopter',img:'toys/helicopter.webp',vi:'trực thăng'},
                {w:'lorry',img:'toys/lorry.webp',vi:'xe tải'},
                {w:'monster',img:'toys/monster.webp',vi:'quái vật'},
                {w:'motorbike',img:'toys/motorbike.webp',vi:'xe máy'},
                {w:'plane',img:'toys/plane.webp',vi:'máy bay'},
                {w:'robot',img:'toys/robot.webp',vi:'người máy'},
                {w:'teddy bear',img:'toys/teddy-bear.webp',vi:'gấu bông'},
                {w:'toy',img:'toys/toy.webp',vi:'đồ chơi'},
                {w:'train',img:'toys/train.webp',vi:'xe lửa'}
            ],
            'a1-movers': [
                {w:'model',img:'toys/model.webp',vi:'mô hình'}
            ]
        }
    },
    'transport': {
        name: 'Transport', icon: 'fa-bus',
        levels: {
            'pre-a1-starters': [
                {w:'bike',img:'transport/bike.webp',vi:'xe đạp'},
                {w:'boat',img:'transport/boat.webp',vi:'thuyền'},
                {w:'bus',img:'transport/bus.webp',vi:'xe buýt'},
                {w:'car',img:'transport/car.webp',vi:'xe hơi'},
                {w:'drive',img:'transport/drive.webp',vi:'lái xe'},
                {w:'fly',img:'transport/fly.webp',vi:'bay'},
                {w:'go',img:'transport/go.webp',vi:'đi'},
                {w:'helicopter',img:'transport/helicopter.webp',vi:'trực thăng'},
                {w:'lorry',img:'transport/lorry.webp',vi:'xe tải'},
                {w:'plane',img:'transport/plane.webp',vi:'máy bay'},
                {w:'ride',img:'transport/ride.webp',vi:'cưỡi/đi'},
                {w:'run',img:'transport/run.webp',vi:'chạy'},
                {w:'ship',img:'transport/ship.webp',vi:'tàu'},
                {w:'swim',img:'transport/swim.webp',vi:'bơi'},
                {w:'train',img:'transport/train.webp',vi:'xe lửa'}
            ],
            'a1-movers': [
                {w:'bus station',img:'transport/bus-station.webp',vi:'bến xe buýt'},
                {w:'bus stop',img:'transport/bus-stop.webp',vi:'trạm xe buýt'},
                {w:'drive',img:'transport/drive.webp',vi:'lái xe'},
                {w:'driver',img:'transport/driver.webp',vi:'tài xế'},
                {w:'ride',img:'transport/ride.webp',vi:'cưỡi/đi'},
                {w:'station',img:'transport/station.webp',vi:'nhà ga'},
                {w:'ticket',img:'transport/ticket.webp',vi:'vé'},
                {w:'tractor',img:'transport/tractor.webp',vi:'máy kéo'},
                {w:'trip',img:'transport/trip.webp',vi:'chuyến đi'}
            ],
            'a2-flyers': [
                {w:'ambulance',img:'transport/ambulance.webp',vi:'xe cứu thương'},
                {w:'bicycle',img:'transport/bicycle.webp',vi:'xe đạp'},
                {w:'fire engine',img:'transport/fire-engine.webp',vi:'xe cứu hỏa'},
                {w:'journey',img:'transport/journey.webp',vi:'hành trình'},
                {w:'lift (ride)',img:'transport/lift-ride.webp',vi:'đi nhờ xe'},
                {w:'motorway',img:'transport/motorway.webp',vi:'đường cao tốc'},
                {w:'passenger',img:'transport/passenger.webp',vi:'hành khách'},
                {w:'platform',img:'transport/platform.webp',vi:'sân ga'},
                {w:'racing (car/bike)',img:'transport/racing-car-bike.webp',vi:'đua xe'},
                {w:'railway',img:'transport/railway.webp',vi:'đường sắt'},
                {w:'rocket',img:'transport/rocket.webp',vi:'tên lửa'},
                {w:'spaceship',img:'transport/spaceship.webp',vi:'tàu vũ trụ'},
                {w:'taxi',img:'transport/taxi.webp',vi:'xe taxi'},
                {w:'tour',img:'transport/tour.webp',vi:'chuyến tham quan'},
                {w:'traffic',img:'transport/traffic.webp',vi:'giao thông'},
                {w:'wheel',img:'transport/wheel.webp',vi:'bánh xe'}
            ]
        }
    },
    'weather': {
        name: 'Weather', icon: 'fa-cloud-sun',
        levels: {
            'pre-a1-starters': [
                {w:'sun',img:'weather/sun.webp',vi:'mặt trời'}
            ],
            'a1-movers': [
                {w:'cloud',img:'weather/cloud.webp',vi:'mây'},
                {w:'cloudy',img:'weather/cloudy.webp',vi:'nhiều mây'},
                {w:'ice',img:'weather/ice.webp',vi:'băng'},
                {w:'rain',img:'weather/rain.webp',vi:'mưa'},
                {w:'rainbow',img:'weather/rainbow.webp',vi:'cầu vồng'},
                {w:'sky',img:'weather/sky.webp',vi:'bầu trời'},
                {w:'snow',img:'weather/snow.webp',vi:'tuyết'},
                {w:'sunny',img:'weather/sunny.webp',vi:'nắng'},
                {w:'weather',img:'weather/weather.webp',vi:'thời tiết'},
                {w:'wind',img:'weather/wind.webp',vi:'gió'},
                {w:'windy',img:'weather/windy.webp',vi:'nhiều gió'}
            ],
            'a2-flyers': [
                {w:'fog',img:'weather/fog.webp',vi:'sương mù'},
                {w:'foggy',img:'weather/foggy.webp',vi:'có sương mù'},
                {w:'storm',img:'weather/storm.webp',vi:'bão'}
            ]
        }
    },
    'work': {
        name: 'Work', icon: 'fa-briefcase',
        levels: {
            'pre-a1-starters': [
                {w:'teacher',img:'work/teacher.webp',vi:'giáo viên'}
            ],
            'a1-movers': [
                {w:'circus',img:'work/circus.webp',vi:'rạp xiếc'},
                {w:'clown',img:'work/clown.webp',vi:'chú hề'},
                {w:'cook',img:'work/cook.webp',vi:'đầu bếp'},
                {w:'dentist',img:'work/dentist.webp',vi:'nha sĩ'},
                {w:'doctor',img:'work/doctor.webp',vi:'bác sĩ'},
                {w:'driver',img:'work/driver.webp',vi:'tài xế'},
                {w:'farmer',img:'work/farmer.webp',vi:'nông dân'},
                {w:'film star',img:'work/film-star.webp',vi:'ngôi sao điện ảnh'},
                {w:'hospital',img:'work/hospital.webp',vi:'bệnh viện'},
                {w:'nurse',img:'work/nurse.webp',vi:'y tá'},
                {w:'pirate',img:'work/pirate.webp',vi:'cướp biển'},
                {w:'pop star',img:'work/pop-star.webp',vi:'ngôi sao nhạc pop'},
                {w:'work',img:'work/work.webp',vi:'làm việc'}
            ],
            'a2-flyers': [
                {w:'actor',img:'work/actor.webp',vi:'diễn viên'},
                {w:'airport',img:'work/airport.webp',vi:'sân bay'},
                {w:'ambulance',img:'work/ambulance.webp',vi:'xe cứu thương'},
                {w:'artist',img:'work/artist.webp',vi:'nghệ sĩ'},
                {w:'astronaut',img:'work/astronaut.webp',vi:'phi hành gia'},
                {w:'business',img:'work/business.webp',vi:'kinh doanh'},
                {w:'businessman/woman',img:'work/businessman-woman.webp',vi:'doanh nhân'},
                {w:'designer',img:'work/designer.webp',vi:'nhà thiết kế'},
                {w:'engineer',img:'work/engineer.webp',vi:'kỹ sư'},
                {w:'factory',img:'work/factory.webp',vi:'nhà máy'},
                {w:'fire engine',img:'work/fire-engine.webp',vi:'xe cứu hỏa'},
                {w:'fire fighter',img:'work/fire-fighter.webp',vi:'lính cứu hỏa'},
                {w:'job',img:'work/job.webp',vi:'công việc'},
                {w:'journalist',img:'work/journalist.webp',vi:'nhà báo'},
                {w:'manager',img:'work/manager.webp',vi:'quản lý'},
                {w:'mechanic',img:'work/mechanic.webp',vi:'thợ cơ khí'},
                {w:'meeting',img:'work/meeting.webp',vi:'cuộc họp'},
                {w:'news',img:'work/news.webp',vi:'tin tức'},
                {w:'newspaper',img:'work/newspaper.webp',vi:'báo'},
                {w:'office',img:'work/office.webp',vi:'văn phòng'},
                {w:'photographer',img:'work/photographer.webp',vi:'nhiếp ảnh gia'},
                {w:'pilot',img:'work/pilot.webp',vi:'phi công'},
                {w:'police officer',img:'work/police-officer.webp',vi:'cảnh sát'},
                {w:'police station',img:'work/police-station.webp',vi:'đồn cảnh sát'},
                {w:'queen',img:'work/queen.webp',vi:'nữ hoàng'},
                {w:'rocket',img:'work/rocket.webp',vi:'tên lửa'},
                {w:'singer',img:'work/singer.webp',vi:'ca sĩ'},
                {w:'taxi',img:'work/taxi.webp',vi:'xe taxi'},
                {w:'waiter',img:'work/waiter.webp',vi:'người phục vụ'}
            ]
        }
    },
    'world-around-us': {
        name: 'The World Around Us', icon: 'fa-globe',
        levels: {
            'pre-a1-starters': [
                {w:'beach',img:'world-around-us/beach.webp',vi:'bãi biển'},
                {w:'sand',img:'world-around-us/sand.webp',vi:'cát'},
                {w:'sea',img:'world-around-us/sea.webp',vi:'biển'},
                {w:'shell',img:'world-around-us/shell.webp',vi:'vỏ sò'},
                {w:'street',img:'world-around-us/street.webp',vi:'đường phố'},
                {w:'sun',img:'world-around-us/sun.webp',vi:'mặt trời'},
                {w:'tree',img:'world-around-us/tree.webp',vi:'cây'},
                {w:'water',img:'world-around-us/water.webp',vi:'nước'}
            ],
            'a1-movers': [
                {w:'building',img:'world-around-us/building.webp',vi:'tòa nhà'},
                {w:'city',img:'world-around-us/city.webp',vi:'thành phố'},
                {w:'country',img:'world-around-us/country.webp',vi:'đất nước'},
                {w:'countryside',img:'world-around-us/countryside.webp',vi:'nông thôn'},
                {w:'field',img:'world-around-us/field.webp',vi:'cánh đồng'},
                {w:'forest',img:'world-around-us/forest.webp',vi:'rừng'},
                {w:'grass',img:'world-around-us/grass.webp',vi:'cỏ'},
                {w:'ground',img:'world-around-us/ground.webp',vi:'mặt đất'},
                {w:'island',img:'world-around-us/island.webp',vi:'đảo'},
                {w:'lake',img:'world-around-us/lake.webp',vi:'hồ'},
                {w:'leaf/leaves',img:'world-around-us/leaf-leaves.webp',vi:'lá cây'},
                {w:'moon',img:'world-around-us/moon.webp',vi:'mặt trăng'},
                {w:'mountain',img:'world-around-us/mountain.webp',vi:'núi'},
                {w:'plant',img:'world-around-us/plant.webp',vi:'cây'},
                {w:'river',img:'world-around-us/river.webp',vi:'sông'},
                {w:'road',img:'world-around-us/road.webp',vi:'đường'},
                {w:'rock',img:'world-around-us/rock.webp',vi:'đá'},
                {w:'sky',img:'world-around-us/sky.webp',vi:'bầu trời'},
                {w:'star',img:'world-around-us/star.webp',vi:'ngôi sao'},
                {w:'town',img:'world-around-us/town.webp',vi:'thị trấn'},
                {w:'village',img:'world-around-us/village.webp',vi:'làng'},
                {w:'waterfall',img:'world-around-us/waterfall.webp',vi:'thác nước'},
                {w:'wave',img:'world-around-us/wave.webp',vi:'sóng'},
                {w:'world',img:'world-around-us/world.webp',vi:'thế giới'}
            ],
            'a2-flyers': [
                {w:'air',img:'world-around-us/air.webp',vi:'không khí'},
                {w:'bridge',img:'world-around-us/bridge.webp',vi:'cầu'},
                {w:'castle',img:'world-around-us/castle.webp',vi:'lâu đài'},
                {w:'cave',img:'world-around-us/cave.webp',vi:'hang động'},
                {w:'desert',img:'world-around-us/desert.webp',vi:'sa mạc'},
                {w:'Earth',img:'world-around-us/earth.webp',vi:'Trái Đất'},
                {w:'entrance',img:'world-around-us/entrance.webp',vi:'lối vào'},
                {w:'environment',img:'world-around-us/environment.webp',vi:'môi trường'},
                {w:'exit',img:'world-around-us/exit.webp',vi:'lối ra'},
                {w:'fire',img:'world-around-us/fire.webp',vi:'lửa'},
                {w:'future',img:'world-around-us/future.webp',vi:'tương lai'},
                {w:'hill',img:'world-around-us/hill.webp',vi:'đồi'},
                {w:'land',img:'world-around-us/land.webp',vi:'đất liền'},
                {w:'ocean',img:'world-around-us/ocean.webp',vi:'đại dương'},
                {w:'planet',img:'world-around-us/planet.webp',vi:'hành tinh'},
                {w:'pond',img:'world-around-us/pond.webp',vi:'ao'},
                {w:'space',img:'world-around-us/space.webp',vi:'không gian'},
                {w:'stone',img:'world-around-us/stone.webp',vi:'đá'},
                {w:'stream',img:'world-around-us/stream.webp',vi:'suối'},
                {w:'view',img:'world-around-us/view.webp',vi:'cảnh'},
                {w:'wood',img:'world-around-us/wood.webp',vi:'rừng/gỗ'}
            ]
        }
    },
    'a2key-appliances': {
        name: 'Appliances', icon: 'fa-plug',
        levels: {
            'a2-key': [
                {w:'camera',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/appliances/image1.webp',vi:'m\u00E1y \u1EA3nh'},
                {w:'CD player',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/appliances/image2.webp',vi:'\u0111\u1EA7u CD'},
                {w:'clock',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/appliances/image3.webp',vi:'\u0111\u1ED3ng h\u1ED3'},
                {w:'computer',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/appliances/image4.webp',vi:'m\u00E1y t\u00EDnh'},
                {w:'cooker',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/appliances/image5.webp',vi:'b\u1EBFp n\u1EA5u'},
                {w:'digital camera',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/appliances/image6.webp',vi:'m\u00E1y \u1EA3nh s\u1ED1'},
                {w:'DVD player',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/appliances/image7.webp',vi:'\u0111\u1EA7u DVD'},
                {w:'electric',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/appliances/image8.webp',vi:'\u0111i\u1EC7n'},
                {w:'electricity',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/appliances/image9.webp',vi:'\u0111i\u1EC7n n\u0103ng'},
                {w:'fridge',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/appliances/image10.webp',vi:'t\u1EE7 l\u1EA1nh'},
                {w:'gas',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/appliances/image11.webp',vi:'gas'},
                {w:'heating',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/appliances/image12.webp',vi:'s\u01B0\u1EDFi \u1EA5m'},
                {w:'lamp',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/appliances/image13.webp',vi:'\u0111\u00E8n b\u00E0n'},
                {w:'laptop',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/appliances/image14.webp',vi:'m\u00E1y t\u00EDnh x\u00E1ch tay'},
                {w:'lights',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/appliances/image15.webp',vi:'\u0111\u00E8n'},
                {w:'mobile',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/appliances/image16.webp',vi:'\u0111i\u1EC7n tho\u1EA1i di \u0111\u1ED9ng'},
                {w:'MP3 player',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/appliances/image17.webp',vi:'m\u00E1y nghe nh\u1EA1c MP3'},
                {w:'oven',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/appliances/image18.webp',vi:'l\u00F2 n\u01B0\u1EDBng'},
                {w:'PC',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/appliances/image19.webp',vi:'m\u00E1y t\u00EDnh c\u00E1 nh\u00E2n'},
                {w:'phone',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/appliances/image20.webp',vi:'\u0111i\u1EC7n tho\u1EA1i'},
                {w:'radio',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/appliances/image21.webp',vi:'radio'},
                {w:'telephone',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/appliances/image22.webp',vi:'\u0111i\u1EC7n tho\u1EA1i b\u00E0n'},
                {w:'television',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/appliances/image23.webp',vi:'ti vi'},
                {w:'video',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/appliances/image24.webp',vi:'video'},
                {w:'washing machine',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/appliances/image25.webp',vi:'m\u00E1y gi\u1EB7t'}
            ]
        }
    },
    'a2key-communication': {
        name: 'Communication and Technology', icon: 'fa-comments',
        levels: {
            'a2-key': [
                {w:'address',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/communication-and-technology/image1.webp',vi:'\u0111\u1ECBa ch\u1EC9'},
                {w:'at',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/communication-and-technology/image2.webp',vi:'@'},
                {w:'by post',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/communication-and-technology/image3.webp',vi:'qua b\u01B0u \u0111i\u1EC7n'},
                {w:'call',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/communication-and-technology/image4.webp',vi:'g\u1ECDi \u0111i\u1EC7n'},
                {w:'camera',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/communication-and-technology/image5.webp',vi:'m\u00E1y \u1EA3nh'},
                {w:'CD player',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/communication-and-technology/image6.webp',vi:'\u0111\u1EA7u CD'},
                {w:'chat',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/communication-and-technology/image7.webp',vi:'tr\u00F2 chuy\u1EC7n'},
                {w:'click',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/communication-and-technology/image8.webp',vi:'nh\u1EA5p chu\u1ED9t'},
                {w:'computer',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/communication-and-technology/image9.webp',vi:'m\u00E1y t\u00EDnh'},
                {w:'conversation',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/communication-and-technology/image10.webp',vi:'cu\u1ED9c h\u1ED9i tho\u1EA1i'},
                {w:'digital',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/communication-and-technology/image11.webp',vi:'k\u1EF9 thu\u1EADt s\u1ED1'},
                {w:'digital camera',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/communication-and-technology/image12.webp',vi:'m\u00E1y \u1EA3nh s\u1ED1'},
                {w:'dot',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/communication-and-technology/image13.webp',vi:'d\u1EA5u ch\u1EA5m'},
                {w:'download',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/communication-and-technology/image14.webp',vi:'t\u1EA3i xu\u1ED1ng'},
                {w:'DVD player',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/communication-and-technology/image15.webp',vi:'\u0111\u1EA7u DVD'},
                {w:'email',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/communication-and-technology/image16.webp',vi:'email'},
                {w:'envelope',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/communication-and-technology/image17.webp',vi:'phong b\u00EC'},
                {w:'file',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/communication-and-technology/image18.webp',vi:'t\u1EC7p'},
                {w:'information',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/communication-and-technology/image19.webp',vi:'th\u00F4ng tin'},
                {w:'internet',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/communication-and-technology/image20.webp',vi:'internet'},
                {w:'keyboard',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/communication-and-technology/image21.webp',vi:'b\u00E0n ph\u00EDm'},
                {w:'laptop',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/communication-and-technology/image22.webp',vi:'m\u00E1y t\u00EDnh x\u00E1ch tay'},
                {w:'mobile',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/communication-and-technology/image23.webp',vi:'\u0111i\u1EC7n tho\u1EA1i di \u0111\u1ED9ng'},
                {w:'mouse',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/communication-and-technology/image24.webp',vi:'chu\u1ED9t m\u00E1y t\u00EDnh'},
                {w:'MP3 player',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/communication-and-technology/image25.webp',vi:'m\u00E1y nghe nh\u1EA1c MP3'},
                {w:'net',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/communication-and-technology/image26.webp',vi:'m\u1EA1ng'},
                {w:'online',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/communication-and-technology/image27.webp',vi:'tr\u1EF1c tuy\u1EBFn'},
                {w:'password',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/communication-and-technology/image28.webp',vi:'m\u1EADt kh\u1EA9u'},
                {w:'PC',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/communication-and-technology/image29.webp',vi:'m\u00E1y t\u00EDnh c\u00E1 nh\u00E2n'},
                {w:'photograph',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/communication-and-technology/image30.webp',vi:'\u1EA3nh ch\u1EE5p'},
                {w:'photography',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/communication-and-technology/image31.webp',vi:'nhi\u1EBFp \u1EA3nh'},
                {w:'phone',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/communication-and-technology/image32.webp',vi:'\u0111i\u1EC7n tho\u1EA1i'},
                {w:'printer',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/communication-and-technology/image33.webp',vi:'m\u00E1y in'},
                {w:'screen',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/communication-and-technology/image34.webp',vi:'m\u00E0n h\u00ECnh'},
                {w:'software',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/communication-and-technology/image35.webp',vi:'ph\u1EA7n m\u1EC1m'},
                {w:'talk',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/communication-and-technology/image36.webp',vi:'n\u00F3i chuy\u1EC7n'},
                {w:'telephone',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/communication-and-technology/image37.webp',vi:'\u0111i\u1EC7n tho\u1EA1i b\u00E0n'},
                {w:'text',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/communication-and-technology/image38.webp',vi:'tin nh\u1EAFn'},
                {w:'video',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/communication-and-technology/image39.webp',vi:'video'},
                {w:'web',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/communication-and-technology/image40.webp',vi:'web'},
                {w:'web page',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/communication-and-technology/image41.webp',vi:'trang web'},
                {w:'website',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/communication-and-technology/image42.webp',vi:'trang web'}
            ]
        }
    },
        'a2key-clothes': {
        name: 'Clothes and Accessories', icon: 'fa-shirt',
        levels: {
            'a2-key': [
                {w:'bag',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/clothes-and-accessories/image1.webp'},
                {w:'bathing suit',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/clothes-and-accessories/image2.webp'},
                {w:'belt',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/clothes-and-accessories/image3.webp'},
                {w:'blouse',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/clothes-and-accessories/image4.webp'},
                {w:'boot',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/clothes-and-accessories/image5.webp'},
                {w:'bracelet',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/clothes-and-accessories/image6.webp'},
                {w:'cap',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/clothes-and-accessories/image7.webp'},
                {w:'chain',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/clothes-and-accessories/image8.webp'},
                {w:'clothes',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/clothes-and-accessories/image9.webp'},
                {w:'coat',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/clothes-and-accessories/image10.webp'},
                {w:'costume',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/clothes-and-accessories/image11.webp'},
                {w:'dress',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/clothes-and-accessories/image12.webp'},
                {w:'earring',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/clothes-and-accessories/image13.webp'},
                {w:'fashion',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/clothes-and-accessories/image14.webp'},
                {w:'get dressed',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/clothes-and-accessories/image15.webp'},
                {w:'glasses',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/clothes-and-accessories/image16.webp'},
                {w:'glove',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/clothes-and-accessories/image17.webp'},
                {w:'handbag',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/clothes-and-accessories/image18.webp'},
                {w:'hat',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/clothes-and-accessories/image19.webp'},
                {w:'jacket',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/clothes-and-accessories/image20.webp'},
                {w:'jeans',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/clothes-and-accessories/image21.webp'},
                {w:'jewellery',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/clothes-and-accessories/image22.webp'},
                {w:'jumper',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/clothes-and-accessories/image23.webp'},
                {w:'kit',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/clothes-and-accessories/image24.webp'},
                {w:'necklace',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/clothes-and-accessories/image25.webp'},
                {w:'pocket',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/clothes-and-accessories/image26.webp'},
                {w:'purse',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/clothes-and-accessories/image27.webp'},
                {w:'raincoat',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/clothes-and-accessories/image28.webp'},
                {w:'ring',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/clothes-and-accessories/image29.webp'},
                {w:'scarf',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/clothes-and-accessories/image30.webp'},
                {w:'shirt',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/clothes-and-accessories/image31.webp'},
                {w:'shoes',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/clothes-and-accessories/image32.webp'},
                {w:'shorts',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/clothes-and-accessories/image33.webp'},
                {w:'skirt',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/clothes-and-accessories/image34.webp'},
                {w:'sock',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/clothes-and-accessories/image35.webp'},
                {w:'suit',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/clothes-and-accessories/image36.webp'},
                {w:'sunglasses',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/clothes-and-accessories/image37.webp'},
                {w:'sweater',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/clothes-and-accessories/image38.webp'},
                {w:'swimming costume',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/clothes-and-accessories/image39.webp'},
                {w:'swimsuit',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/clothes-and-accessories/image11.webp'},
                {w:'tie',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/clothes-and-accessories/image40.webp'},
                {w:'tights',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/clothes-and-accessories/image41.webp'},
                {w:'trainers',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/clothes-and-accessories/image42.webp'},
                {w:'trousers',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/clothes-and-accessories/image43.webp'},
                {w:'try on',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/clothes-and-accessories/image44.webp'},
                {w:'T-shirt',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/clothes-and-accessories/image45.webp'},
                {w:'umbrella',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/clothes-and-accessories/image46.webp'},
                {w:'uniform',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/clothes-and-accessories/image47.webp'},
                {w:'wallet',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/clothes-and-accessories/image48.webp'},
                {w:'watch',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/clothes-and-accessories/image49.webp'},
                {w:'wear',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/clothes-and-accessories/image50.webp'}
            ]
        }
    },
    'a2key-entertainment': {
        name: 'Entertainment and Media', icon: 'fa-film',
        levels: {
            'a2-key': [
                {w:'act',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image1.webp'},
                {w:'actor',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image2.webp'},
                {w:'adventure',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image3.webp'},
                {w:'advertisement',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image4.webp'},
                {w:'art',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image5.webp'},
                {w:'article',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image6.webp'},
                {w:'board game',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image7.webp'},
                {w:'book',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image8.webp'},
                {w:'card',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image9.webp'},
                {w:'cartoon',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image10.webp'},
                {w:'CD player',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image11.webp'},
                {w:'chess',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image12.webp'},
                {w:'cinema',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image13.webp'},
                {w:'classical music',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image14.webp'},
                {w:'competition',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image15.webp'},
                {w:'concert',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image16.webp'},
                {w:'dance',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image17.webp'},
                {w:'dancer',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image18.webp'},
                {w:'draw',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image19.webp'},
                {w:'drawing',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image20.webp'},
                {w:'disco',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image21.webp'},
                {w:'drum',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image22.webp'},
                {w:'DVD player',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image23.webp'},
                {w:'exhibition',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image24.webp'},
                {w:'festival',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image25.webp'},
                {w:'film',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image26.webp'},
                {w:'fun',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image27.webp'},
                {w:'go out',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image28.webp'},
                {w:'group',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image29.webp'},
                {w:'guitar',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image30.webp'},
                {w:'hip hop',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image31.webp'},
                {w:'instrument',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image32.webp'},
                {w:'keyboard',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image33.webp'},
                {w:'laugh',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image34.webp'},
                {w:'listen to',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image35.webp'},
                {w:'look at',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image36.webp'},
                {w:'magazine',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image37.webp'},
                {w:'MP3 player',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image38.webp'},
                {w:'museum',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image39.webp'},
                {w:'music',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image40.webp'},
                {w:'musician',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image41.webp'},
                {w:'news',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image42.webp'},
                {w:'newspaper',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image43.webp'},
                {w:'opera',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image44.webp'},
                {w:'paint',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image45.webp'},
                {w:'painter',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image46.webp'},
                {w:'photograph',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image47.webp'},
                {w:'photographer',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image48.webp'},
                {w:'photography',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image49.webp'},
                {w:'piano',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image50.webp'},
                {w:'picture',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image51.webp'},
                {w:'play',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image52.webp'},
                {w:'pop music',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image53.webp'},
                {w:'practice',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image54.webp'},
                {w:'practise',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image55.webp'},
                {w:'programme',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image56.webp'},
                {w:'project',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image57.webp'},
                {w:'radio',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image58.webp'},
                {w:'read',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image59.webp'},
                {w:'rock concert',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image60.webp'},
                {w:'screen',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image61.webp'},
                {w:'show',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image62.webp'},
                {w:'sing',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image63.webp'},
                {w:'singer',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image64.webp'},
                {w:'song',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image65.webp'},
                {w:'television',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image66.webp'},
                {w:'theatre',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image67.webp'},
                {w:'ticket',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image68.webp'},
                {w:'video game',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image69.webp'},
                {w:'watch',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/entertainment-and-media/image70.webp'}
            ]
        }
    },
    'a2key-food': {
        name: 'Food and Drink', icon: 'fa-utensils',
        levels: {
            'a2-key': [
                {w:'apple',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image1.webp'},
                {w:'bake',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image2.webp'},
                {w:'banana',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image3.webp'},
                {w:'barbecue',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image4.webp'},
                {w:'biscuit',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image5.webp'},
                {w:'boil',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image6.webp'},
                {w:'boiled',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image7.webp'},
                {w:'bottle',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image8.webp'},
                {w:'bowl',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image9.webp'},
                {w:'box',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image10.webp'},
                {w:'bread',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image11.webp'},
                {w:'break',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image12.webp'},
                {w:'breakfast',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image13.webp'},
                {w:'burger',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image14.webp'},
                {w:'butter',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image15.webp'},
                {w:'café',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image16.webp'},
                {w:'cafeteria',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image17.webp'},
                {w:'cake',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image18.webp'},
                {w:'can',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image19.webp'},
                {w:'candy',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image20.webp'},
                {w:'carrot',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image21.webp'},
                {w:'cereal',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image22.webp'},
                {w:'cheese',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image23.webp'},
                {w:'chef',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image24.webp'},
                {w:'chicken',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image25.webp'},
                {w:'chilli',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image26.webp'},
                {w:'chips',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image27.webp'},
                {w:'chocolate',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image28.webp'},
                {w:'coffee',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image29.webp'},
                {w:'cola',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image30.webp'},
                {w:'cook',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image31.webp'},
                {w:'cooker',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image32.webp'},
                {w:'cream',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image33.webp'},
                {w:'cup',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image34.webp'},
                {w:'curry',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image35.webp'},
                {w:'cut',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image36.webp'},
                {w:'delicious',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image37.webp'},
                {w:'dessert',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image38.webp'},
                {w:'dinner',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image39.webp'},
                {w:'dish',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image40.webp'},
                {w:'drink',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image41.webp'},
                {w:'eat',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image42.webp'},
                {w:'egg',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image43.webp'},
                {w:'fish',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image44.webp'},
                {w:'food',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image45.webp'},
                {w:'fork',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image46.webp'},
                {w:'fridge',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image47.webp'},
                {w:'fried',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image48.webp'},
                {w:'fruit',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image49.webp'},
                {w:'garlic',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image50.webp'},
                {w:'glass',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image51.webp'},
                {w:'grape',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image52.webp'},
                {w:'grilled',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image53.webp'},
                {w:'honey',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image54.webp'},
                {w:'hungry',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image55.webp'},
                {w:'ice',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image56.webp'},
                {w:'ice cream',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image57.webp'},
                {w:'jam',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image58.webp'},
                {w:'juice',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image59.webp'},
                {w:'kitchen',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image60.webp'},
                {w:'knife',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image61.webp'},
                {w:'lemon',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image62.webp'},
                {w:'lemonade',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image63.webp'},
                {w:'lunch',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image64.webp'},
                {w:'main course',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image65.webp'},
                {w:'meal',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image66.webp'},
                {w:'meat',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image67.webp'},
                {w:'melon',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image68.webp'},
                {w:'menu',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image69.webp'},
                {w:'milk',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image70.webp'},
                {w:'mineral water',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image71.webp'},
                {w:'mushroom',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image72.webp'},
                {w:'oil',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image73.webp'},
                {w:'omelette',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image74.webp'},
                {w:'onion',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image75.webp'},
                {w:'orange',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image76.webp'},
                {w:'pasta',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image77.webp'},
                {w:'pear',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image78.webp'},
                {w:'pepper',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image79.webp'},
                {w:'picnic',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image80.webp'},
                {w:'piece of cake',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image81.webp'},
                {w:'pizza',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image82.webp'},
                {w:'plate',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image83.webp'},
                {w:'potato',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image84.webp'},
                {w:'rice',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image85.webp'},
                {w:'roast',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image86.webp'},
                {w:'salad',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image87.webp'},
                {w:'salt',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image88.webp'},
                {w:'sandwich',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image89.webp'},
                {w:'sauce',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image90.webp'},
                {w:'sausage',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image91.webp'},
                {w:'slice',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image92.webp'},
                {w:'snack',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image93.webp'},
                {w:'soup',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image94.webp'},
                {w:'steak',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image95.webp'},
                {w:'strawberry',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image96.webp'},
                {w:'sugar',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image97.webp'},
                {w:'sweet',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image98.webp'},
                {w:'tea',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image99.webp'},
                {w:'thirsty',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image100.webp'},
                {w:'toast',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image101.webp'},
                {w:'tomato',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image102.webp'},
                {w:'vegetable',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image103.webp'},
                {w:'waiter',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image104.webp'},
                {w:'waitress',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image105.webp'},
                {w:'wash up',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image106.webp'},
                {w:'yoghurt',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/food-and-drink/image107.webp'}
            ]
        }
    },
    'a2key-education': {
        name: 'Education', icon: 'fa-graduation-cap',
        levels: {
            'a2-key': [
                {w:'advanced',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/education/image1.webp'},
                {w:'beginner',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/education/image2.webp'},
                {w:'biology',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/education/image3.webp'},
                {w:'blackboard',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/education/image4.webp'},
                {w:'board',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/education/image5.webp'},
                {w:'book',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/education/image6.webp'},
                {w:'bookshelf',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/education/image7.webp'},
                {w:'chemistry',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/education/image8.webp'},
                {w:'class',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/education/image9.webp'},
                {w:'classmate',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/education/image10.webp'},
                {w:'classroom',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/education/image11.webp'},
                {w:'clever',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/education/image12.webp'},
                {w:'coach',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/education/image13.webp'},
                {w:'college',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/education/image14.webp'},
                {w:'course',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/education/image15.webp'},
                {w:'desk',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/education/image16.webp'},
                {w:'dictionary',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/education/image17.webp'},
                {w:'diploma',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/education/image18.webp'},
                {w:'eraser',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/education/image19.webp'},
                {w:'exam',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/education/image20.webp'},
                {w:'geography',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/education/image21.webp'},
                {w:'history',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/education/image22.webp'},
                {w:'homework',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/education/image23.webp'},
                {w:'information',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/education/image24.webp'},
                {w:'instructions',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/education/image25.webp'},
                {w:'know',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/education/image26.webp'},
                {w:'language',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/education/image27.webp'},
                {w:'learn',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/education/image28.webp'},
                {w:'lesson',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/education/image29.webp'},
                {w:'level',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/education/image30.webp'},
                {w:'library',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/education/image31.webp'},
                {w:'mark',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/education/image32.webp'},
                {w:'maths',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/education/image33.webp'},
                {w:'note',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/education/image34.webp'},
                {w:'physics',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/education/image35.webp'},
                {w:'practice',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/education/image36.webp'},
                {w:'practise',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/education/image37.webp'},
                {w:'project',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/education/image38.webp'},
                {w:'pupil',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/education/image39.webp'},
                {w:'read',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/education/image40.webp'},
                {w:'remember',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/education/image41.webp'},
                {w:'rubber',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/education/image42.webp'},
                {w:'ruler',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/education/image43.webp'},
                {w:'school',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/education/image44.webp'},
                {w:'science',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/education/image45.webp'},
                {w:'student',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/education/image46.webp'},
                {w:'studies',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/education/image47.webp'},
                {w:'study',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/education/image48.webp'},
                {w:'subject',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/education/image49.webp'},
                {w:'teach',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/education/image50.webp'},
                {w:'teacher',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/education/image51.webp'},
                {w:'term',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/education/image52.webp'},
                {w:'test',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/education/image53.webp'},
                {w:'university',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/education/image54.webp'}
            ]
        }
    },
    'a2key-work-and-jobs': {
        name: 'Work and Jobs', icon: 'fa-briefcase',
        levels: {
            'a2-key': [
                {w:'actor',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/work-and-jobs/image1.webp'},
                {w:'artist',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/work-and-jobs/image2.webp'},
                {w:'boss',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/work-and-jobs/image3.webp'},
                {w:'break',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/work-and-jobs/image4.webp'},
                {w:'business',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/work-and-jobs/image5.webp'},
                {w:'businessman',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/work-and-jobs/image6.webp'},
                {w:'businesswoman',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/work-and-jobs/image7.webp'},
                {w:'chemist',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/work-and-jobs/image8.webp'},
                {w:'cleaner',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/work-and-jobs/image9.webp'},
                {w:'coach',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/work-and-jobs/image10.webp'},
                {w:'company',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/work-and-jobs/image11.webp'},
                {w:'computer',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/work-and-jobs/image12.webp'},
                {w:'cook',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/work-and-jobs/image13.webp'},
                {w:'customer',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/work-and-jobs/image14.webp'},
                {w:'dentist',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/work-and-jobs/image15.webp'},
                {w:'desk',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/work-and-jobs/image16.webp'},
                {w:'diary',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/work-and-jobs/image17.webp'},
                {w:'diploma',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/work-and-jobs/image18.webp'},
                {w:'doctor',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/work-and-jobs/image19.webp'},
                {w:'Dr',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/work-and-jobs/image20.webp'},
                {w:'driver',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/work-and-jobs/image21.webp'},
                {w:'earn',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/work-and-jobs/image22.webp'},
                {w:'email',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/work-and-jobs/image23.webp'},
                {w:'engineer',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/work-and-jobs/image24.webp'},
                {w:'explorer',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/work-and-jobs/image25.webp'},
                {w:'factory',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/work-and-jobs/image26.webp'},
                {w:'farm',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/work-and-jobs/image27.webp'},
                {w:'farmer',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/work-and-jobs/image28.webp'},
                {w:'footballer',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/work-and-jobs/image29.webp'},
                {w:'football player',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/work-and-jobs/image30.webp'},
                {w:'guest',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/work-and-jobs/image31.webp'},
                {w:'guide',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/work-and-jobs/image32.webp'},
                {w:'instructions',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/work-and-jobs/image33.webp'},
                {w:'job',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/work-and-jobs/image34.webp'},
                {w:'journalist',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/work-and-jobs/image35.webp'},
                {w:'king',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/work-and-jobs/image36.webp'},
                {w:'letter',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/work-and-jobs/image37.webp'},
                {w:'manager',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/work-and-jobs/image38.webp'},
                {w:'mechanic',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/work-and-jobs/image39.webp'},
                {w:'meeting',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/work-and-jobs/image40.webp'},
                {w:'message',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/work-and-jobs/image41.webp'},
                {w:'musician',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/work-and-jobs/image42.webp'},
                {w:'nurse',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/work-and-jobs/image43.webp'},
                {w:'occupation',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/work-and-jobs/image44.webp'},
                {w:'office',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/work-and-jobs/image45.webp'},
                {w:'painter',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/work-and-jobs/image46.webp'},
                {w:'photographer',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/work-and-jobs/image47.webp'},
                {w:'pilot',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/work-and-jobs/image48.webp'},
                {w:'police officer',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/work-and-jobs/image49.webp'},
                {w:'queen',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/work-and-jobs/image50.webp'},
                {w:'receptionist',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/work-and-jobs/image51.webp'},
                {w:'secretary',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/work-and-jobs/image52.webp'},
                {w:'shop assistant',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/work-and-jobs/image53.webp'},
                {w:'shopper',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/work-and-jobs/image54.webp'},
                {w:'singer',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/work-and-jobs/image55.webp'},
                {w:'staff',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/work-and-jobs/image56.webp'},
                {w:'student',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/work-and-jobs/image57.webp'},
                {w:'teacher',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/work-and-jobs/image58.webp'},
                {w:'tennis player',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/work-and-jobs/image59.webp'},
                {w:'tour guide',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/work-and-jobs/image60.webp'},
                {w:'uniform',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/work-and-jobs/image61.webp'},
                {w:'waiter',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/work-and-jobs/image62.webp'},
                {w:'waitress',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/work-and-jobs/image63.webp'},
                {w:'work',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/work-and-jobs/image64.webp'},
                {w:'worker',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/work-and-jobs/image65.webp'},
                {w:'writer',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/work-and-jobs/image66.webp'}
            ]
        }
    },
    'a2key-time': {
        name: 'Time', icon: 'fa-clock',
        levels: {
            'a2-key': [
                {w:'afternoon',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/time/image1.webp'},
                {w:'a.m.',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/time/image2.webp'},
                {w:'p.m.',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/time/image3.webp'},
                {w:'appointment',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/time/image4.webp'},
                {w:'autumn',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/time/image5.webp'},
                {w:'birthday',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/time/image6.webp'},
                {w:'calendar',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/time/image7.webp'},
                {w:'century',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/time/image8.webp'},
                {w:'clock',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/time/image9.webp'},
                {w:'daily',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/time/image10.webp'},
                {w:'date',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/time/image11.webp'},
                {w:'day',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/time/image12.webp'},
                {w:'diary',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/time/image13.webp'},
                {w:'evening',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/time/image14.webp'},
                {w:'half past',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/time/image15.webp'},
                {w:'holidays',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/time/image16.webp'},
                {w:'hour',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/time/image17.webp'},
                {w:'January',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/time/image18.webp'},
                {w:'February',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/time/image19.webp'},
                {w:'March',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/time/image20.webp'},
                {w:'April',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/time/image21.webp'},
                {w:'May',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/time/image22.webp'},
                {w:'June',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/time/image23.webp'},
                {w:'July',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/time/image24.webp'},
                {w:'August',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/time/image25.webp'},
                {w:'September',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/time/image26.webp'},
                {w:'October',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/time/image27.webp'},
                {w:'November',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/time/image28.webp'},
                {w:'December',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/time/image29.webp'},
                {w:'meeting',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/time/image30.webp'},
                {w:'midnight',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/time/image31.webp'},
                {w:'minute',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/time/image32.webp'},
                {w:'moment',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/time/image33.webp'},
                {w:'Monday',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/time/image34.webp'},
                {w:'Tuesday',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/time/image35.webp'},
                {w:'Wednesday',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/time/image36.webp'},
                {w:'Thursday',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/time/image37.webp'},
                {w:'Friday',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/time/image38.webp'},
                {w:'Saturday',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/time/image39.webp'},
                {w:'Sunday',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/time/image40.webp'},
                {w:'month',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/time/image41.webp'},
                {w:'monthly',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/time/image42.webp'},
                {w:'morning',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/time/image43.webp'},
                {w:'night',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/time/image44.webp'},
                {w:'noon',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/time/image45.webp'},
                {w:'o\'clock',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/time/image46.webp'},
                {w:'past',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/time/image47.webp'},
                {w:'quarter past',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/time/image48.webp'},
                {w:'quarter to',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/time/image49.webp'},
                {w:'second',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/time/image50.webp'},
                {w:'spring',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/time/image51.webp'},
                {w:'summer',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/time/image52.webp'},
                {w:'time',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/time/image53.webp'},
                {w:'today',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/time/image54.webp'},
                {w:'tomorrow',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/time/image55.webp'},
                {w:'tonight',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/time/image56.webp'},
                {w:'week',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/time/image57.webp'},
                {w:'weekday',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/time/image58.webp'},
                {w:'weekend',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/time/image59.webp'},
                {w:'weekly',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/time/image60.webp'},
                {w:'winter',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/time/image61.webp'},
                {w:'working hours',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/time/image62.webp'},
                {w:'year',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/time/image63.webp'},
                {w:'yesterday',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/time/image64.webp'}
            ]
        }
    },
    'a2key-travel-and-transport': {
        name: 'Travel and Transport', icon: 'fa-plane',
        levels: {
            'a2-key': [
                {w:'aeroplane',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image1.webp'},
                {w:'airport',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image2.webp'},
                {w:'ambulance',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image3.webp'},
                {w:'backpack',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image4.webp'},
                {w:'boat',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image5.webp'},
                {w:'bridge',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image6.webp'},
                {w:'bus',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image7.webp'},
                {w:'bus station',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image8.webp'},
                {w:'bus stop',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image9.webp'},
                {w:'car',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image10.webp'},
                {w:'case',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image11.webp'},
                {w:'coach',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image12.webp'},
                {w:'country',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image13.webp'},
                {w:'delay',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image14.webp'},
                {w:'delayed',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image15.webp'},
                {w:'drive',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image16.webp'},
                {w:'driver',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image17.webp'},
                {w:'driving licence',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image18.webp'},
                {w:'engine',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image19.webp'},
                {w:'engineer',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image20.webp'},
                {w:'explorer',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image21.webp'},
                {w:'far',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image22.webp'},
                {w:'flight',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image23.webp'},
                {w:'fly',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image24.webp'},
                {w:'garage',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image25.webp'},
                {w:'helicopter',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image26.webp'},
                {w:'journey',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image27.webp'},
                {w:'leave',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image28.webp'},
                {w:'left',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image29.webp'},
                {w:'light',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image30.webp'},
                {w:'luggage',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image31.webp'},
                {w:'machine',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image32.webp'},
                {w:'map',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image33.webp'},
                {w:'mechanic',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image34.webp'},
                {w:'mirror',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image35.webp'},
                {w:'miss',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image36.webp'},
                {w:'motorbike',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image37.webp'},
                {w:'motorway',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image38.webp'},
                {w:'move',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image39.webp'},
                {w:'oil',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image40.webp'},
                {w:'park',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image41.webp'},
                {w:'passenger',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image42.webp'},
                {w:'passport',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image43.webp'},
                {w:'petrol',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image44.webp'},
                {w:'petrol station',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image45.webp'},
                {w:'pilot',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image46.webp'},
                {w:'platform',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image47.webp'},
                {w:'railway',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image48.webp'},
                {w:'repair',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image49.webp'},
                {w:'return',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image50.webp'},
                {w:'ride',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image51.webp'},
                {w:'right',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image52.webp'},
                {w:'road',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image53.webp'},
                {w:'roundabout',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image54.webp'},
                {w:'sailing',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image55.webp'},
                {w:'seat',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image56.webp'},
                {w:'ship',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image57.webp'},
                {w:'station',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image58.webp'},
                {w:'stop',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image59.webp'},
                {w:'straight on',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image60.webp'},
                {w:'street',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image61.webp'},
                {w:'suitcase',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image62.webp'},
                {w:'taxi',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image63.webp'},
                {w:'ticket',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image64.webp'},
                {w:'tour',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image65.webp'},
                {w:'tour guide',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image66.webp'},
                {w:'tourist',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image67.webp'},
                {w:'tourist information centre',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image68.webp'},
                {w:'traffic',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image69.webp'},
                {w:'traffic light',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image70.webp'},
                {w:'train',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image71.webp'},
                {w:'tram',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image72.webp'},
                {w:'travel',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image73.webp'},
                {w:'trip',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image74.webp'},
                {w:'tyre',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image75.webp'},
                {w:'underground',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image76.webp'},
                {w:'visit',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image77.webp'},
                {w:'visitor',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image78.webp'},
                {w:'way',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image79.webp'},
                {w:'wheel',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image80.webp'},
                {w:'window',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/travel-and-transport/image81.webp'}
            ]
        }
    },
    // Irregular verbs (KET): V1 + Vietnamese meaning shown, students write V2 and V3. Only Anagram and Type the Answer.
    'a2key-irregular-verbs': {
        name: 'Irregular Verbs', icon: 'fa-code-branch', verbs: true, activities: ['anagram', 'type-answer'],
        levels: {
            'a2-key': [
                {"w":"be","v2":["was","were"],"v3":["been"],"vi":"th\u00ec, l\u00e0, \u1edf"},
                {"w":"bear","v2":["bore"],"v3":["born","borne"],"vi":"sinh ra (th\u01b0\u1eddng g\u1eb7p: be born = \u0111\u01b0\u1ee3c sinh ra)"},
                {"w":"beat","v2":["beat"],"v3":["beaten"],"vi":"\u0111\u00e1nh b\u1ea1i, th\u1eafng"},
                {"w":"become","v2":["became"],"v3":["become"],"vi":"tr\u1edf th\u00e0nh"},
                {"w":"begin","v2":["began"],"v3":["begun"],"vi":"b\u1eaft \u0111\u1ea7u"},
                {"w":"bet","v2":["bet"],"v3":["bet"],"vi":"c\u00e1 c\u01b0\u1ee3c (I bet = t\u00f4i ch\u1eafc l\u00e0)"},
                {"w":"break","v2":["broke"],"v3":["broken"],"vi":"l\u00e0m v\u1ee1, l\u00e0m h\u1ecfng"},
                {"w":"bring","v2":["brought"],"v3":["brought"],"vi":"mang \u0111\u1ebfn"},
                {"w":"build","v2":["built"],"v3":["built"],"vi":"x\u00e2y d\u1ef1ng"},
                {"w":"buy","v2":["bought"],"v3":["bought"],"vi":"mua"},
                {"w":"catch","v2":["caught"],"v3":["caught"],"vi":"b\u1eaft; \u0111\u00f3n (xe); b\u1ecb (c\u1ea3m)"},
                {"w":"choose","v2":["chose"],"v3":["chosen"],"vi":"ch\u1ecdn"},
                {"w":"come","v2":["came"],"v3":["come"],"vi":"\u0111\u1ebfn"},
                {"w":"cost","v2":["cost"],"v3":["cost"],"vi":"c\u00f3 gi\u00e1 l\u00e0"},
                {"w":"cut","v2":["cut"],"v3":["cut"],"vi":"c\u1eaft"},
                {"w":"do","v2":["did"],"v3":["done"],"vi":"l\u00e0m"},
                {"w":"draw","v2":["drew"],"v3":["drawn"],"vi":"v\u1ebd"},
                {"w":"dream","v2":["dreamt","dreamed"],"v3":["dreamt","dreamed"],"vi":"m\u01a1, m\u01a1 \u01b0\u1edbc"},
                {"w":"drink","v2":["drank"],"v3":["drunk"],"vi":"u\u1ed1ng"},
                {"w":"drive","v2":["drove"],"v3":["driven"],"vi":"l\u00e1i xe"},
                {"w":"eat","v2":["ate"],"v3":["eaten"],"vi":"\u0103n"},
                {"w":"fall","v2":["fell"],"v3":["fallen"],"vi":"ng\u00e3, r\u01a1i"},
                {"w":"feed","v2":["fed"],"v3":["fed"],"vi":"cho \u0103n"},
                {"w":"feel","v2":["felt"],"v3":["felt"],"vi":"c\u1ea3m th\u1ea5y"},
                {"w":"find","v2":["found"],"v3":["found"],"vi":"t\u00ecm th\u1ea5y"},
                {"w":"fly","v2":["flew"],"v3":["flown"],"vi":"bay"},
                {"w":"forget","v2":["forgot"],"v3":["forgotten"],"vi":"qu\u00ean"},
                {"w":"get","v2":["got"],"v3":["got","gotten"],"vi":"l\u1ea5y, nh\u1eadn \u0111\u01b0\u1ee3c; tr\u1edf n\u00ean"},
                {"w":"give","v2":["gave"],"v3":["given"],"vi":"cho, \u0111\u01b0a"},
                {"w":"go","v2":["went"],"v3":["gone"],"vi":"\u0111i"},
                {"w":"grow","v2":["grew"],"v3":["grown"],"vi":"l\u1edbn l\u00ean; tr\u1ed3ng"},
                {"w":"hang","v2":["hung"],"v3":["hung"],"vi":"treo (hang out = t\u1ee5 t\u1eadp, \u0111i ch\u01a1i)"},
                {"w":"have","v2":["had"],"v3":["had"],"vi":"c\u00f3; \u0103n, u\u1ed1ng"},
                {"w":"hear","v2":["heard"],"v3":["heard"],"vi":"nghe th\u1ea5y"},
                {"w":"hide","v2":["hid"],"v3":["hidden"],"vi":"tr\u1ed1n, gi\u1ea5u"},
                {"w":"hit","v2":["hit"],"v3":["hit"],"vi":"\u0111\u00e1nh, va v\u00e0o"},
                {"w":"hold","v2":["held"],"v3":["held"],"vi":"c\u1ea7m, gi\u1eef; t\u1ed5 ch\u1ee9c"},
                {"w":"hurt","v2":["hurt"],"v3":["hurt"],"vi":"l\u00e0m \u0111au, b\u1ecb \u0111au"},
                {"w":"keep","v2":["kept"],"v3":["kept"],"vi":"gi\u1eef"},
                {"w":"know","v2":["knew"],"v3":["known"],"vi":"bi\u1ebft"},
                {"w":"learn","v2":["learnt","learned"],"v3":["learnt","learned"],"vi":"h\u1ecdc"},
                {"w":"leave","v2":["left"],"v3":["left"],"vi":"r\u1eddi \u0111i; \u0111\u1ec3 l\u1ea1i"},
                {"w":"lend","v2":["lent"],"v3":["lent"],"vi":"cho m\u01b0\u1ee3n"},
                {"w":"let","v2":["let"],"v3":["let"],"vi":"\u0111\u1ec3, cho ph\u00e9p"},
                {"w":"lie","v2":["lay"],"v3":["lain"],"vi":"n\u1eb1m"},
                {"w":"lose","v2":["lost"],"v3":["lost"],"vi":"l\u00e0m m\u1ea5t; thua"},
                {"w":"make","v2":["made"],"v3":["made"],"vi":"l\u00e0m, t\u1ea1o ra"},
                {"w":"mean","v2":["meant"],"v3":["meant"],"vi":"c\u00f3 ngh\u0129a l\u00e0"},
                {"w":"meet","v2":["met"],"v3":["met"],"vi":"g\u1eb7p"},
                {"w":"pay","v2":["paid"],"v3":["paid"],"vi":"tr\u1ea3 ti\u1ec1n"},
                {"w":"put","v2":["put"],"v3":["put"],"vi":"\u0111\u1eb7t, \u0111\u1ec3"},
                {"w":"read","v2":["read"],"v3":["read"],"vi":"\u0111\u1ecdc","say":"red, red"},
                {"w":"ride","v2":["rode"],"v3":["ridden"],"vi":"c\u01b0\u1ee1i, \u0111i (xe \u0111\u1ea1p, ng\u1ef1a)"},
                {"w":"ring","v2":["rang"],"v3":["rung"],"vi":"g\u1ecdi \u0111i\u1ec7n; reo, rung chu\u00f4ng"},
                {"w":"run","v2":["ran"],"v3":["run"],"vi":"ch\u1ea1y"},
                {"w":"say","v2":["said"],"v3":["said"],"vi":"n\u00f3i"},
                {"w":"see","v2":["saw"],"v3":["seen"],"vi":"nh\u00ecn th\u1ea5y"},
                {"w":"sell","v2":["sold"],"v3":["sold"],"vi":"b\u00e1n"},
                {"w":"send","v2":["sent"],"v3":["sent"],"vi":"g\u1eedi"},
                {"w":"set","v2":["set"],"v3":["set"],"vi":"\u0111\u1eb7t, \u0111\u1ec3; thi\u1ebft l\u1eadp"},
                {"w":"shine","v2":["shone"],"v3":["shone"],"vi":"chi\u1ebfu s\u00e1ng, t\u1ecfa s\u00e1ng"},
                {"w":"show","v2":["showed"],"v3":["shown"],"vi":"cho xem, ch\u1ec9"},
                {"w":"shut","v2":["shut"],"v3":["shut"],"vi":"\u0111\u00f3ng l\u1ea1i"},
                {"w":"sing","v2":["sang"],"v3":["sung"],"vi":"h\u00e1t"},
                {"w":"sit","v2":["sat"],"v3":["sat"],"vi":"ng\u1ed3i"},
                {"w":"sleep","v2":["slept"],"v3":["slept"],"vi":"ng\u1ee7"},
                {"w":"smell","v2":["smelt","smelled"],"v3":["smelt","smelled"],"vi":"ng\u1eedi, c\u00f3 m\u00f9i"},
                {"w":"speak","v2":["spoke"],"v3":["spoken"],"vi":"n\u00f3i"},
                {"w":"spell","v2":["spelt","spelled"],"v3":["spelt","spelled"],"vi":"\u0111\u00e1nh v\u1ea7n"},
                {"w":"spend","v2":["spent"],"v3":["spent"],"vi":"ti\u00eau (ti\u1ec1n), d\u00e0nh (th\u1eddi gian)"},
                {"w":"spoil","v2":["spoilt","spoiled"],"v3":["spoilt","spoiled"],"vi":"l\u00e0m h\u1ecfng"},
                {"w":"stand","v2":["stood"],"v3":["stood"],"vi":"\u0111\u1ee9ng"},
                {"w":"steal","v2":["stole"],"v3":["stolen"],"vi":"\u0103n tr\u1ed9m"},
                {"w":"stick","v2":["stuck"],"v3":["stuck"],"vi":"d\u00e1n, d\u00ednh; m\u1eafc k\u1eb9t"},
                {"w":"swim","v2":["swam"],"v3":["swum"],"vi":"b\u01a1i"},
                {"w":"take","v2":["took"],"v3":["taken"],"vi":"c\u1ea7m, l\u1ea5y; m\u1ea5t (th\u1eddi gian)"},
                {"w":"teach","v2":["taught"],"v3":["taught"],"vi":"d\u1ea1y"},
                {"w":"tell","v2":["told"],"v3":["told"],"vi":"k\u1ec3, b\u1ea3o"},
                {"w":"think","v2":["thought"],"v3":["thought"],"vi":"ngh\u0129"},
                {"w":"throw","v2":["threw"],"v3":["thrown"],"vi":"n\u00e9m"},
                {"w":"understand","v2":["understood"],"v3":["understood"],"vi":"hi\u1ec3u"},
                {"w":"wake","v2":["woke"],"v3":["woken"],"vi":"th\u1ee9c d\u1eady, \u0111\u00e1nh th\u1ee9c"},
                {"w":"wear","v2":["wore"],"v3":["worn"],"vi":"m\u1eb7c, \u0111\u1ed9i, mang"},
                {"w":"win","v2":["won"],"v3":["won"],"vi":"chi\u1ebfn th\u1eafng"},
                {"w":"write","v2":["wrote"],"v3":["written"],"vi":"vi\u1ebft"},
                {"w":"freeze","v2":["froze"],"v3":["frozen"],"vi":"\u0111\u00f3ng b\u0103ng, \u0111\u00f4ng l\u1ea1nh (g\u1eb7p: frozen food, freezing)"},
                {"w":"sew","v2":["sewed"],"v3":["sewn","sewed"],"vi":"may v\u00e1 (g\u1eb7p: a sewing club)"},
                {"w":"upset","v2":["upset"],"v3":["upset"],"vi":"l\u00e0m bu\u1ed3n l\u00f2ng (g\u1eb7p: be upset = bu\u1ed3n b\u1ef1c)"}
            ]
        }
    },
    'a2key-weather': {
        name: 'Weather', icon: 'fa-cloud-sun',
        levels: {
            'a2-key': [
                {w:'cloud',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/weather/image1.webp'},
                {w:'cloudy',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/weather/image2.webp'},
                {w:'cold',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/weather/image3.webp'},
                {w:'fog',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/weather/image4.webp'},
                {w:'foggy',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/weather/image5.webp'},
                {w:'hot',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/weather/image6.webp'},
                {w:'ice',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/weather/image7.webp'},
                {w:'rain',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/weather/image8.webp'},
                {w:'snow',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/weather/image9.webp'},
                {w:'storm',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/weather/image10.webp'},
                {w:'sun',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/weather/image11.webp'},
                {w:'sunny',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/weather/image12.webp'},
                {w:'thunderstorm',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/weather/image13.webp'},
                {w:'warm',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/weather/image14.webp'},
                {w:'weather',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/weather/image15.webp'},
                {w:'wet',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/weather/image16.webp'},
                {w:'wind',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/weather/image17.webp'},
                {w:'windy',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/weather/image18.webp'}
            ]
        }
    },
    'a2key-sport': {
        name: 'Sport', icon: 'fa-futbol',
        levels: {
            'a2-key': [
                {w:'ball',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image1.webp'},
                {w:'badminton',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image2.webp'},
                {w:'baseball',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image3.webp'},
                {w:'basketball',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image4.webp'},
                {w:'bat',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image5.webp'},
                {w:'bathing suit',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image6.webp'},
                {w:'beach',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image7.webp'},
                {w:'bicycle',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image8.webp'},
                {w:'bike',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image9.webp'},
                {w:'boat',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image10.webp'},
                {w:'catch',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image11.webp'},
                {w:'climb',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image12.webp'},
                {w:'club',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image13.webp'},
                {w:'coach',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image14.webp'},
                {w:'competition',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image15.webp'},
                {w:'cricket',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image16.webp'},
                {w:'cycling',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image17.webp'},
                {w:'enter a competition',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image18.webp'},
                {w:'fishing',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image19.webp'},
                {w:'football',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image20.webp'},
                {w:'football player',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image21.webp'},
                {w:'game',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image22.webp'},
                {w:'goal',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image23.webp'},
                {w:'golf',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image24.webp'},
                {w:'hockey',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image25.webp'},
                {w:'kit',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image26.webp'},
                {w:'luck',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image27.webp'},
                {w:'member',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image28.webp'},
                {w:'play',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image29.webp'},
                {w:'player',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image30.webp'},
                {w:'pool',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image31.webp'},
                {w:'practice',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image32.webp'},
                {w:'practise',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image33.webp'},
                {w:'prize',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image34.webp'},
                {w:'race',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image35.webp'},
                {w:'racket',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image36.webp'},
                {w:'rest',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image37.webp'},
                {w:'ride',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image38.webp'},
                {w:'riding',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image39.webp'},
                {w:'rugby',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image40.webp'},
                {w:'run',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image41.webp'},
                {w:'sailing',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image42.webp'},
                {w:'sea',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image43.webp'},
                {w:'skate',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image44.webp'},
                {w:'skateboard',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image45.webp'},
                {w:'ski',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image46.webp'},
                {w:'skiing',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image47.webp'},
                {w:'snowboard',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image48.webp'},
                {w:'snowboarding',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image49.webp'},
                {w:'soccer',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image50.webp'},
                {w:'sports',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image51.webp'},
                {w:'sports centre',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image52.webp'},
                {w:'stadium',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image53.webp'},
                {w:'surf',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image54.webp'},
                {w:'surfboard',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image55.webp'},
                {w:'surfboarding',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image56.webp'},
                {w:'swim',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image57.webp'},
                {w:'swimming',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image58.webp'},
                {w:'swimming costume',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image59.webp'},
                {w:'swimming pool',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image60.webp'},
                {w:'swimsuit',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image61.webp'},
                {w:'table tennis',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image62.webp'},
                {w:'team',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image63.webp'},
                {w:'tennis',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image64.webp'},
                {w:'tennis player',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image65.webp'},
                {w:'throw',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image66.webp'},
                {w:'ticket',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image67.webp'},
                {w:'tired',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image68.webp'},
                {w:'trainers',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image69.webp'},
                {w:'versus',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image70.webp'},
                {w:'volleyball',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image71.webp'},
                {w:'walk',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image72.webp'},
                {w:'watch',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image73.webp'},
                {w:'win',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image74.webp'},
                {w:'windsurfing',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image75.webp'},
                {w:'winner',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/sport/image76.webp'}
            ]
        }
    },
    'a2key-the-natural-world': {
        name: 'The Natural World', icon: 'fa-leaf',
        levels: {
            'a2-key': [
                {w:'air',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/the-natural-world/image1.webp'},
                {w:'autumn',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/the-natural-world/image2.webp'},
                {w:'beach',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/the-natural-world/image3.webp'},
                {w:'bee',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/the-natural-world/image4.webp'},
                {w:'country',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/the-natural-world/image5.webp'},
                {w:'countryside',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/the-natural-world/image6.webp'},
                {w:'desert',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/the-natural-world/image7.webp'},
                {w:'east',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/the-natural-world/image8.webp'},
                {w:'explorer',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/the-natural-world/image9.webp'},
                {w:'field',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/the-natural-world/image10.webp'},
                {w:'fire',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/the-natural-world/image11.webp'},
                {w:'flower',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/the-natural-world/image12.webp'},
                {w:'forest',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/the-natural-world/image13.webp'},
                {w:'grass',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/the-natural-world/image14.webp'},
                {w:'grow',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/the-natural-world/image15.webp'},
                {w:'hill',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/the-natural-world/image16.webp'},
                {w:'hot',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/the-natural-world/image17.webp'},
                {w:'ice',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/the-natural-world/image18.webp'},
                {w:'island',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/the-natural-world/image19.webp'},
                {w:'lake',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/the-natural-world/image20.webp'},
                {w:'moon',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/the-natural-world/image21.webp'},
                {w:'mountain',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/the-natural-world/image22.webp'},
                {w:'north',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/the-natural-world/image23.webp'},
                {w:'plant',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/the-natural-world/image24.webp'},
                {w:'rabbit',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/the-natural-world/image25.webp'},
                {w:'river',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/the-natural-world/image26.webp'},
                {w:'sea',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/the-natural-world/image27.webp'},
                {w:'sky',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/the-natural-world/image28.webp'},
                {w:'south',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/the-natural-world/image29.webp'},
                {w:'space',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/the-natural-world/image30.webp'},
                {w:'spring',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/the-natural-world/image31.webp'},
                {w:'star',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/the-natural-world/image32.webp'},
                {w:'summer',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/the-natural-world/image33.webp'},
                {w:'tree',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/the-natural-world/image34.webp'},
                {w:'water',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/the-natural-world/image35.webp'},
                {w:'west',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/the-natural-world/image36.webp'},
                {w:'winter',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/the-natural-world/image37.webp'},
                {w:'wood',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/the-natural-world/image38.webp'},
                {w:'wool',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/the-natural-world/image39.webp'},
                {w:'world',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/the-natural-world/image40.webp'}
            ]
        }
    },
    'a2key-services': {
        name: 'Services', icon: 'fa-concierge-bell',
        levels: {
            'a2-key': [
                {w:'bank',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/services/image1.webp'},
                {w:'café',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/services/image2.webp'},
                {w:'cafeteria',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/services/image3.webp'},
                {w:'cinema',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/services/image4.webp'},
                {w:'dentist',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/services/image5.webp'},
                {w:'doctor',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/services/image6.webp'},
                {w:'garage',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/services/image7.webp'},
                {w:'hotel',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/services/image8.webp'},
                {w:'library',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/services/image9.webp'},
                {w:'museum',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/services/image10.webp'},
                {w:'petrol station',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/services/image11.webp'},
                {w:'post office',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/services/image12.webp'},
                {w:'restaurant',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/services/image13.webp'},
                {w:'sports centre',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/services/image14.webp'},
                {w:'swimming pool',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/services/image15.webp'},
                {w:'theatre',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/services/image16.webp'},
                {w:'tourist information centre',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/services/image17.webp'}
            ]
        }
    },
    'a2key-shopping': {
        name: 'Shopping', icon: 'fa-shopping-cart',
        levels: {
            'a2-key': [
                {w:'advertisement',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/shopping/image1.webp'},
                {w:'assistant',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/shopping/image2.webp'},
                {w:'bill',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/shopping/image3.webp'},
                {w:'bookshop',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/shopping/image4.webp'},
                {w:'buy',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/shopping/image5.webp'},
                {w:'cash',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/shopping/image6.webp'},
                {w:'cent',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/shopping/image7.webp'},
                {w:'change',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/shopping/image8.webp'},
                {w:'cheap',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/shopping/image9.webp'},
                {w:'cheque',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/shopping/image10.webp'},
                {w:'close',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/shopping/image11.webp'},
                {w:'closed',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/shopping/image12.webp'},
                {w:'cost',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/shopping/image13.webp'},
                {w:'credit card',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/shopping/image14.webp'},
                {w:'customer',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/shopping/image15.webp'},
                {w:'department store',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/shopping/image16.webp'},
                {w:'dollar',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/shopping/image17.webp'},
                {w:'euro',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/shopping/image18.webp'},
                {w:'expensive',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/shopping/image19.webp'},
                {w:'for sale',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/shopping/image20.webp'},
                {w:'go shopping',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/shopping/image21.webp'},
                {w:'open',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/shopping/image22.webp'},
                {w:'pay for',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/shopping/image23.webp'},
                {w:'penny',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/shopping/image24.webp'},
                {w:'pound',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/shopping/image25.webp'},
                {w:'price',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/shopping/image26.webp'},
                {w:'receipt',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/shopping/image27.webp'},
                {w:'rent',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/shopping/image28.webp'},
                {w:'shop',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/shopping/image29.webp'},
                {w:'shop assistant',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/shopping/image30.webp'},
                {w:'shopper',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/shopping/image31.webp'},
                {w:'shopping',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/shopping/image32.webp'},
                {w:'spend',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/shopping/image33.webp'},
                {w:'store',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/shopping/image34.webp'},
                {w:'supermarket',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/shopping/image35.webp'},
                {w:'try on',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/shopping/image36.webp'}
            ]
        }
    },
    'a2key-places-town-and-city': {
        name: 'Places: Town and City', icon: 'fa-city',
        levels: {
            'a2-key': [
                {w:'airport',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-town-and-city/image1.webp'},
                {w:'bridge',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-town-and-city/image2.webp'},
                {w:'bus station',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-town-and-city/image3.webp'},
                {w:'bus stop',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-town-and-city/image4.webp'},
                {w:'car park',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-town-and-city/image5.webp'},
                {w:'city centre',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-town-and-city/image6.webp'},
                {w:'corner',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-town-and-city/image7.webp'},
                {w:'market',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-town-and-city/image8.webp'},
                {w:'motorway',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-town-and-city/image9.webp'},
                {w:'park',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-town-and-city/image10.webp'},
                {w:'petrol station',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-town-and-city/image11.webp'},
                {w:'playground',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-town-and-city/image12.webp'},
                {w:'road',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-town-and-city/image13.webp'},
                {w:'roundabout',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-town-and-city/image14.webp'},
                {w:'square',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-town-and-city/image15.webp'},
                {w:'station',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-town-and-city/image16.webp'},
                {w:'street',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-town-and-city/image17.webp'},
                {w:'town',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-town-and-city/image18.webp'},
                {w:'underground',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-town-and-city/image19.webp'},
                {w:'zoo',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-town-and-city/image20.webp'}
            ]
        }
    },
    'a2key-places-countryside': {
        name: 'Places: Countryside', icon: 'fa-tree',
        levels: {
            'a2-key': [
                {w:'area',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-countryside/image1.webp'},
                {w:'beach',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-countryside/image2.webp'},
                {w:'campsite',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-countryside/image3.webp'},
                {w:'farm',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-countryside/image4.webp'},
                {w:'field',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-countryside/image5.webp'},
                {w:'forest',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-countryside/image6.webp'},
                {w:'hill',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-countryside/image7.webp'},
                {w:'island',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-countryside/image8.webp'},
                {w:'lake',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-countryside/image9.webp'},
                {w:'mountain',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-countryside/image10.webp'},
                {w:'path',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-countryside/image11.webp'},
                {w:'railway',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-countryside/image12.webp'},
                {w:'rainforest',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-countryside/image13.webp'},
                {w:'river',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-countryside/image14.webp'},
                {w:'sea',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-countryside/image15.webp'},
                {w:'sky',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-countryside/image16.webp'},
                {w:'village',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-countryside/image17.webp'},
                {w:'wood',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-countryside/image18.webp'}
            ]
        }
    },
    'a2key-places-buildings': {
        name: 'Places: Buildings', icon: 'fa-building',
        levels: {
            'a2-key': [
                {w:'apartment building',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-buildings/image1.webp'},
                {w:'bank',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-buildings/image2.webp'},
                {w:'block',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-buildings/image3.webp'},
                {w:'bookshop',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-buildings/image4.webp'},
                {w:'bookstore',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-buildings/image5.webp'},
                {w:'building',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-buildings/image6.webp'},
                {w:'café',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-buildings/image7.webp'},
                {w:'cafeteria',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-buildings/image8.webp'},
                {w:'castle',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-buildings/image9.webp'},
                {w:'cinema',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-buildings/image10.webp'},
                {w:'college',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-buildings/image11.webp'},
                {w:'department store',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-buildings/image12.webp'},
                {w:'disco',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-buildings/image13.webp'},
                {w:'elevator',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-buildings/image14.webp'},
                {w:'entrance',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-buildings/image15.webp'},
                {w:'exit',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-buildings/image16.webp'},
                {w:'factory',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-buildings/image17.webp'},
                {w:'flat',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-buildings/image18.webp'},
                {w:'garage',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-buildings/image19.webp'},
                {w:'grocery store',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-buildings/image20.webp'},
                {w:'guest-house',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-buildings/image21.webp'},
                {w:'hospital',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-buildings/image22.webp'},
                {w:'hotel',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-buildings/image23.webp'},
                {w:'house',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-buildings/image24.webp'},
                {w:'library',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-buildings/image25.webp'},
                {w:'lift',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-buildings/image26.webp'},
                {w:'museum',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-buildings/image27.webp'},
                {w:'office',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-buildings/image28.webp'},
                {w:'pharmacy',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-buildings/image29.webp'},
                {w:'police station',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-buildings/image30.webp'},
                {w:'post office',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-buildings/image31.webp'},
                {w:'railway station',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-buildings/image32.webp'},
                {w:'school',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-buildings/image33.webp'},
                {w:'shop',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-buildings/image34.webp'},
                {w:'sports centre',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-buildings/image35.webp'},
                {w:'stadium',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-buildings/image36.webp'},
                {w:'supermarket',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-buildings/image37.webp'},
                {w:'swimming pool',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-buildings/image38.webp'},
                {w:'theatre',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-buildings/image39.webp'},
                {w:'university',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/places-buildings/image40.webp'}
            ]
        }
    },
    'a2key-personal-feelings': {
        name: 'Personal Feelings, Opinions and Experiences', icon: 'fa-heart',
        levels: {
            'a2-key': [
                {w:'able',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image1.webp'},
                {w:'afraid',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image2.webp'},
                {w:'alone',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image3.webp'},
                {w:'amazing',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image4.webp'},
                {w:'angry',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image5.webp'},
                {w:'bad',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image6.webp'},
                {w:'beautiful',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image7.webp'},
                {w:'better',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image8.webp'},
                {w:'big',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image9.webp'},
                {w:'bored',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image10.webp'},
                {w:'boring',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image11.webp'},
                {w:'brave',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image12.webp'},
                {w:'brilliant',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image13.webp'},
                {w:'busy',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image14.webp'},
                {w:'careful',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image15.webp'},
                {w:'clear',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image16.webp'},
                {w:'clever',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image17.webp'},
                {w:'cool',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image18.webp'},
                {w:'different',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image19.webp'},
                {w:'difficult',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image20.webp'},
                {w:'excellent',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image21.webp'},
                {w:'famous',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image22.webp'},
                {w:'fast',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image23.webp'},
                {w:'favourite',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image24.webp'},
                {w:'fine',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image25.webp'},
                {w:'free',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image26.webp'},
                {w:'friendly',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image27.webp'},
                {w:'funny',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image28.webp'},
                {w:'good',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image29.webp'},
                {w:'great',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image30.webp'},
                {w:'happy',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image31.webp'},
                {w:'hard',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image32.webp'},
                {w:'heavy',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image33.webp'},
                {w:'high',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image34.webp'},
                {w:'hungry',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image35.webp'},
                {w:'important',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image36.webp'},
                {w:'interested',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image37.webp'},
                {w:'interesting',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image38.webp'},
                {w:'kind',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image39.webp'},
                {w:'lovely',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image40.webp'},
                {w:'lucky',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image41.webp'},
                {w:'married',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image42.webp'},
                {w:'modern',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image43.webp'},
                {w:'nice',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image44.webp'},
                {w:'noisy',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image45.webp'},
                {w:'old',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image46.webp'},
                {w:'pleasant',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image47.webp'},
                {w:'poor',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image48.webp'},
                {w:'pretty',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image49.webp'},
                {w:'quick',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image50.webp'},
                {w:'quiet',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image51.webp'},
                {w:'ready',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image52.webp'},
                {w:'real',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image53.webp'},
                {w:'rich',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image54.webp'},
                {w:'right',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image55.webp'},
                {w:'slow',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image56.webp'},
                {w:'small',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image57.webp'},
                {w:'soft',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image58.webp'},
                {w:'sorry',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image59.webp'},
                {w:'special',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image60.webp'},
                {w:'strange',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image61.webp'},
                {w:'strong',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image62.webp'},
                {w:'sure',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image63.webp'},
                {w:'sweet',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image64.webp'},
                {w:'tall',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image65.webp'},
                {w:'terrible',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image66.webp'},
                {w:'tired',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image67.webp'},
                {w:'unhappy',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image68.webp'},
                {w:'useful',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image69.webp'},
                {w:'well',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image70.webp'},
                {w:'worried',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image71.webp'},
                {w:'wrong',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image72.webp'},
                {w:'young',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/personal-feelings/image73.webp'}
            ]
        }
    },
    'a2key-measurements': {
        name: 'Measurements', icon: 'fa-ruler',
        levels: {
            'a2-key': [
                {w:'centimetre',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/measurements/image1.webp'},
                {w:'day',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/measurements/image2.webp'},
                {w:'degree',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/measurements/image3.webp'},
                {w:'gramme',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/measurements/image4.webp'},
                {w:'half',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/measurements/image5.webp'},
                {w:'hour',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/measurements/image6.webp'},
                {w:'kilogramme',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/measurements/image7.webp'},
                {w:'kilometre',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/measurements/image8.webp'},
                {w:'litre',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/measurements/image9.webp'},
                {w:'metre',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/measurements/image10.webp'},
                {w:'minute',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/measurements/image11.webp'},
                {w:'moment',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/measurements/image12.webp'},
                {w:'quarter',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/measurements/image13.webp'},
                {w:'second',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/measurements/image14.webp'},
                {w:'temperature',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/measurements/image15.webp'},
                {w:'week',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/measurements/image16.webp'},
                {w:'year',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/measurements/image17.webp'}
            ]
        }
    },
    'a2key-house-and-home': {
        name: 'House and Home', icon: 'fa-house',
        levels: {
            'a2-key': [
                {w:'address',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/house-and-home/image1.webp'},
                {w:'apartment',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/house-and-home/image2.webp'},
                {w:'armchair',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/house-and-home/image3.webp'},
                {w:'bathtub',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/house-and-home/image4.webp'},
                {w:'bathroom',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/house-and-home/image5.webp'},
                {w:'bed',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/house-and-home/image6.webp'},
                {w:'bedroom',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/house-and-home/image7.webp'},
                {w:'bin',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/house-and-home/image8.webp'},
                {w:'blanket',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/house-and-home/image9.webp'},
                {w:'bookcase',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/house-and-home/image10.webp'},
                {w:'bookshelf',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/house-and-home/image11.webp'},
                {w:'bowl',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/house-and-home/image12.webp'},
                {w:'box',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/house-and-home/image13.webp'},
                {w:'carpet',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/house-and-home/image14.webp'},
                {w:'chair',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/house-and-home/image15.webp'},
                {w:'clock',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/house-and-home/image16.webp'},
                {w:'computer',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/house-and-home/image17.webp'},
                {w:'cooker',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/house-and-home/image18.webp'},
                {w:'cupboard',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/house-and-home/image19.webp'},
                {w:'curtain',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/house-and-home/image20.webp'},
                {w:'desk',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/house-and-home/image21.webp'},
                {w:'dining room',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/house-and-home/image22.webp'},
                {w:'door',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/house-and-home/image23.webp'},
                {w:'downstairs',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/house-and-home/image24.webp'},
                {w:'drawer',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/house-and-home/image25.webp'},
                {w:'DVD player',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/house-and-home/image26.webp'},
                {w:'entrance',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/house-and-home/image27.webp'},
                {w:'flat',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/house-and-home/image28.webp'},
                {w:'floor',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/house-and-home/image29.webp'},
                {w:'fridge',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/house-and-home/image30.webp'},
                {w:'furniture',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/house-and-home/image31.webp'},
                {w:'garage',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/house-and-home/image32.webp'},
                {w:'garden',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/house-and-home/image33.webp'},
                {w:'gas',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/house-and-home/image34.webp'},
                {w:'gate',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/house-and-home/image35.webp'},
                {w:'hall',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/house-and-home/image36.webp'},
                {w:'heating',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/house-and-home/image37.webp'},
                {w:'home',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/house-and-home/image38.webp'},
                {w:'house',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/house-and-home/image39.webp'},
                {w:'key',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/house-and-home/image40.webp'},
                {w:'kitchen',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/house-and-home/image41.webp'},
                {w:'lamp',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/house-and-home/image42.webp'},
                {w:'light',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/house-and-home/image43.webp'},
                {w:'live',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/house-and-home/image44.webp'},
                {w:'living room',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/house-and-home/image45.webp'},
                {w:'oven',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/house-and-home/image46.webp'},
                {w:'pillow',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/house-and-home/image47.webp'},
                {w:'refrigerator',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/house-and-home/image48.webp'},
                {w:'roof',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/house-and-home/image49.webp'},
                {w:'room',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/house-and-home/image50.webp'},
                {w:'rubbish',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/house-and-home/image51.webp'},
                {w:'safe',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/house-and-home/image52.webp'},
                {w:'shelf',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/house-and-home/image53.webp'},
                {w:'shower',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/house-and-home/image54.webp'},
                {w:'sink',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/house-and-home/image55.webp'},
                {w:'sitting room',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/house-and-home/image56.webp'},
                {w:'sofa',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/house-and-home/image57.webp'},
                {w:'stay',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/house-and-home/image58.webp'},
                {w:'toilet',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/house-and-home/image59.webp'},
                {w:'towel',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/house-and-home/image60.webp'}
            ]
        }
    },
    'a2key-hobbies-and-leisure': {
        name: 'Hobbies and Leisure', icon: 'fa-gamepad',
        levels: {
            'a2-key': [
                {w:'barbecue',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/hobbies-and-leisure/image1.webp'},
                {w:'beach',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/hobbies-and-leisure/image2.webp'},
                {w:'bicycle',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/hobbies-and-leisure/image3.webp'},
                {w:'bike',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/hobbies-and-leisure/image4.webp'},
                {w:'book',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/hobbies-and-leisure/image5.webp'},
                {w:'camera',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/hobbies-and-leisure/image6.webp'},
                {w:'camp',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/hobbies-and-leisure/image7.webp'},
                {w:'camping',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/hobbies-and-leisure/image8.webp'},
                {w:'campsite',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/hobbies-and-leisure/image9.webp'},
                {w:'CD player',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/hobbies-and-leisure/image10.webp'},
                {w:'club',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/hobbies-and-leisure/image11.webp'},
                {w:'collect',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/hobbies-and-leisure/image12.webp'},
                {w:'computer',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/hobbies-and-leisure/image13.webp'},
                {w:'cycling',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/hobbies-and-leisure/image14.webp'},
                {w:'dance',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/hobbies-and-leisure/image15.webp'},
                {w:'draw',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/hobbies-and-leisure/image16.webp'},
                {w:'DVD player',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/hobbies-and-leisure/image17.webp'},
                {w:'festival',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/hobbies-and-leisure/image18.webp'},
                {w:'go out',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/hobbies-and-leisure/image19.webp'},
                {w:'go shopping',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/hobbies-and-leisure/image20.webp'},
                {w:'guitar',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/hobbies-and-leisure/image21.webp'},
                {w:'hobby',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/hobbies-and-leisure/image22.webp'},
                {w:'holidays',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/hobbies-and-leisure/image23.webp'},
                {w:'join',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/hobbies-and-leisure/image24.webp'},
                {w:'magazine',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/hobbies-and-leisure/image25.webp'},
                {w:'member',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/hobbies-and-leisure/image26.webp'},
                {w:'MP3 player',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/hobbies-and-leisure/image27.webp'},
                {w:'museum',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/hobbies-and-leisure/image28.webp'},
                {w:'music',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/hobbies-and-leisure/image29.webp'},
                {w:'musician',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/hobbies-and-leisure/image30.webp'},
                {w:'paint',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/hobbies-and-leisure/image31.webp'},
                {w:'park',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/hobbies-and-leisure/image32.webp'},
                {w:'party',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/hobbies-and-leisure/image33.webp'},
                {w:'photograph',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/hobbies-and-leisure/image34.webp'},
                {w:'picnic',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/hobbies-and-leisure/image35.webp'},
                {w:'quiz',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/hobbies-and-leisure/image36.webp'},
                {w:'tent',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/hobbies-and-leisure/image37.webp'},
                {w:'video game',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/hobbies-and-leisure/image38.webp'}
            ]
        }
    },
    'a2key-health': {
        name: 'Health, Medicine and Exercise', icon: 'fa-heartbeat',
        levels: {
            'a2-key': [
                {w:'accident',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/health-medicine-and-exercise/image1.webp'},
                {w:'ambulance',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/health-medicine-and-exercise/image2.webp'},
                {w:'appointment',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/health-medicine-and-exercise/image3.webp'},
                {w:'arm',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/health-medicine-and-exercise/image4.webp'},
                {w:'baby',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/health-medicine-and-exercise/image5.webp'},
                {w:'back',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/health-medicine-and-exercise/image6.webp'},
                {w:'blood',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/health-medicine-and-exercise/image7.webp'},
                {w:'body',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/health-medicine-and-exercise/image8.webp'},
                {w:'brain',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/health-medicine-and-exercise/image9.webp'},
                {w:'break',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/health-medicine-and-exercise/image10.webp'},
                {w:'check',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/health-medicine-and-exercise/image11.webp'},
                {w:'chemist',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/health-medicine-and-exercise/image12.webp'},
                {w:'clean',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/health-medicine-and-exercise/image13.webp'},
                {w:'cold',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/health-medicine-and-exercise/image14.webp'},
                {w:'comb',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/health-medicine-and-exercise/image15.webp'},
                {w:'cut',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/health-medicine-and-exercise/image16.webp'},
                {w:'danger',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/health-medicine-and-exercise/image17.webp'},
                {w:'dangerous',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/health-medicine-and-exercise/image18.webp'},
                {w:'dead',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/health-medicine-and-exercise/image19.webp'},
                {w:'dentist',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/health-medicine-and-exercise/image20.webp'},
                {w:'die',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/health-medicine-and-exercise/image21.webp'},
                {w:'doctor',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/health-medicine-and-exercise/image22.webp'},
                {w:'Dr',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/health-medicine-and-exercise/image23.webp'},
                {w:'ear',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/health-medicine-and-exercise/image24.webp'},
                {w:'exercise',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/health-medicine-and-exercise/image25.webp'},
                {w:'eye',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/health-medicine-and-exercise/image26.webp'},
                {w:'face',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/health-medicine-and-exercise/image27.webp'},
                {w:'fall',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/health-medicine-and-exercise/image28.webp'},
                {w:'feel',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/health-medicine-and-exercise/image29.webp'},
                {w:'finger',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/health-medicine-and-exercise/image30.webp'},
                {w:'fit',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/health-medicine-and-exercise/image31.webp'},
                {w:'foot',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/health-medicine-and-exercise/image32.webp'},
                {w:'hair',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/health-medicine-and-exercise/image33.webp'},
                {w:'hand',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/health-medicine-and-exercise/image34.webp'},
                {w:'head',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/health-medicine-and-exercise/image35.webp'},
                {w:'health',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/health-medicine-and-exercise/image36.webp'},
                {w:'hear',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/health-medicine-and-exercise/image37.webp'},
                {w:'heart',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/health-medicine-and-exercise/image38.webp'},
                {w:'hospital',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/health-medicine-and-exercise/image39.webp'},
                {w:'hurt',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/health-medicine-and-exercise/image40.webp'},
                {w:'ill',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/health-medicine-and-exercise/image41.webp'},
                {w:'leg',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/health-medicine-and-exercise/image42.webp'},
                {w:'lie down',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/health-medicine-and-exercise/image43.webp'},
                {w:'medicine',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/health-medicine-and-exercise/image44.webp'},
                {w:'neck',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/health-medicine-and-exercise/image45.webp'},
                {w:'nose',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/health-medicine-and-exercise/image46.webp'},
                {w:'nurse',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/health-medicine-and-exercise/image47.webp'},
                {w:'pain',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/health-medicine-and-exercise/image48.webp'},
                {w:'problem',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/health-medicine-and-exercise/image49.webp'},
                {w:'rest',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/health-medicine-and-exercise/image50.webp'},
                {w:'run',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/health-medicine-and-exercise/image51.webp'},
                {w:'sick',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/health-medicine-and-exercise/image52.webp'},
                {w:'soap',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/health-medicine-and-exercise/image53.webp'},
                {w:'stomach',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/health-medicine-and-exercise/image54.webp'},
                {w:'stomach ache',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/health-medicine-and-exercise/image55.webp'},
                {w:'swim',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/health-medicine-and-exercise/image56.webp'},
                {w:'temperature',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/health-medicine-and-exercise/image57.webp'},
                {w:'tired',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/health-medicine-and-exercise/image58.webp'},
                {w:'tooth',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/health-medicine-and-exercise/image59.webp'},
                {w:'toothache',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/health-medicine-and-exercise/image60.webp'},
                {w:'toothbrush',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/health-medicine-and-exercise/image61.webp'},
                {w:'walk',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/health-medicine-and-exercise/image62.webp'},
                {w:'well',img:'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/a2-key/vocabulary/health-medicine-and-exercise/image63.webp'}
            ]
        }
    },
    'a2key-reading-p1': {
        name: 'Reading Part 1: Useful Phrases', icon: 'fa-bullhorn',
        levels: {
            'a2-key': [
                {w:'be available',vi:'c\u00F3 s\u1EB5n, r\u1EA3nh'},
                {w:'let someone know',vi:'b\u00E1o cho ai bi\u1EBFt'},
                {w:'find out',vi:'t\u00ECm hi\u1EC3u, ph\u00E1t hi\u1EC7n ra'},
                {w:'be closed',vi:'\u0111\u00F3ng c\u1EEDa'},
                {w:'next week',vi:'tu\u1EA7n sau'},
                {w:'lend someone',vi:'cho ai m\u01B0\u1EE3n'},
                {w:'this week',vi:'tu\u1EA7n n\u00E0y'},
                {w:'help with',vi:'gi\u00FAp l\u00E0m vi\u1EC7c g\u00EC'},
                {w:'buy tickets',vi:'mua v\u00E9'},
                {w:'invite someone',vi:'m\u1EDDi ai \u0111\u00F3'},
                {w:'check if',vi:'ki\u1EC3m tra xem'},
                {w:'every day',vi:'m\u1ED7i ng\u00E0y'},
                {w:'school office',vi:'v\u0103n ph\u00F2ng tr\u01B0\u1EDDng'},
                {w:'at the weekend',vi:'v\u00E0o cu\u1ED1i tu\u1EA7n'},
                {w:'half price',vi:'n\u1EEDa gi\u00E1'},
                {w:'information about',vi:'th\u00F4ng tin v\u1EC1'},
                {w:'offer to',vi:'\u0111\u1EC1 ngh\u1ECB (l\u00E0m g\u00EC)'},
                {w:'on the website',vi:'tr\u00EAn trang web'},
                {w:'see a film',vi:'xem phim'},
                {w:'this afternoon',vi:'chi\u1EC1u nay'},
                {w:'interested in',vi:'quan t\u00E2m \u0111\u1EBFn'},
                {w:'look for',vi:'t\u00ECm ki\u1EBFm'},
                {w:'take part in',vi:'tham gia'},
                {w:'do homework',vi:'l\u00E0m b\u00E0i t\u1EADp v\u1EC1 nh\u00E0'},
                {w:'email me',vi:'g\u1EEDi email cho t\u00F4i'},
                {w:'for sale',vi:'\u0111\u1EC3 b\u00E1n, \u0111\u01B0\u1EE3c rao b\u00E1n'},
                {w:'join a club',vi:'tham gia c\u00E2u l\u1EA1c b\u1ED9'},
                {w:'pay for',vi:'tr\u1EA3 ti\u1EC1n cho'},
                {w:'school trip',vi:'chuy\u1EBFn \u0111i c\u1EE7a tr\u01B0\u1EDDng'},
                {w:'this evening',vi:'t\u1ED1i nay'},
                {w:'at lunchtime',vi:'v\u00E0o gi\u1EDD \u0103n tr\u01B0a'},
                {w:'be late',vi:'b\u1ECB mu\u1ED9n'},
                {w:'speak to',vi:'n\u00F3i chuy\u1EC7n v\u1EDBi'},
                {w:'a meeting',vi:'m\u1ED9t cu\u1ED9c h\u1ECDp'},
                {w:'good for',vi:'t\u1ED1t cho'},
                {w:'pick up',vi:'\u0111\u00F3n (ai); nh\u1EB7t l\u00EAn'},
                {w:'years old',vi:'tu\u1ED5i'},
                {w:'ideas for',vi:'\u00FD t\u01B0\u1EDFng cho'},
                {w:'need help',vi:'c\u1EA7n gi\u00FAp \u0111\u1EE1'},
                {w:'take place',vi:'di\u1EC5n ra'},
                {w:'after school',vi:'sau gi\u1EDD h\u1ECDc'},
                {w:'ask for',vi:'xin, y\u00EAu c\u1EA7u'},
                {w:'at the cinema',vi:'\u1EDF r\u1EA1p chi\u1EBFu phim'},
                {w:'be ready',vi:'s\u1EB5n s\u00E0ng'},
                {w:'club members',vi:'th\u00E0nh vi\u00EAn c\u00E2u l\u1EA1c b\u1ED9'},
                {w:'come back',vi:'quay l\u1EA1i'},
                {w:'football practice',vi:'bu\u1ED5i t\u1EADp b\u00F3ng \u0111\u00E1'},
                {w:'get a lift',vi:'\u0111\u01B0\u1EE3c cho \u0111i nh\u1EDD xe'},
                {w:'instead of',vi:'thay v\u00EC'},
                {w:'maths homework',vi:'b\u00E0i t\u1EADp to\u00E1n v\u1EC1 nh\u00E0'},
                {w:'new members',vi:'th\u00E0nh vi\u00EAn m\u1EDBi'},
                {w:'not well',vi:'kh\u00F4ng kh\u1ECFe'},
                {w:'please note',vi:'xin l\u01B0u \u00FD'},
                {w:'return books',vi:'tr\u1EA3 s\u00E1ch'},
                {w:'school play',vi:'v\u1EDF k\u1ECBch c\u1EE7a tr\u01B0\u1EDDng'},
                {w:'special price',vi:'gi\u00E1 \u0111\u1EB7c bi\u1EC7t'},
                {w:'text me',vi:'nh\u1EAFn tin cho t\u00F4i'},
                {w:'wait for',vi:'ch\u1EDD \u0111\u1EE3i'},
                {w:'become a member',vi:'tr\u1EDF th\u00E0nh th\u00E0nh vi\u00EAn'},
                {w:'all day',vi:'c\u1EA3 ng\u00E0y'},
                {w:'at work',vi:'\u1EDF ch\u1ED7 l\u00E0m'},
                {w:'be careful',vi:'h\u00E3y c\u1EA9n th\u1EADn'},
                {w:'birthday party',vi:'ti\u1EC7c sinh nh\u1EADt'},
                {w:'birthday present',vi:'qu\u00E0 sinh nh\u1EADt'},
                {w:'borrow books',vi:'m\u01B0\u1EE3n s\u00E1ch'},
                {w:'borrow from',vi:'m\u01B0\u1EE3n t\u1EEB (ai)'},
                {w:'different time',vi:'th\u1EDDi gian kh\u00E1c'},
                {w:'everyone is welcome',vi:'m\u1ECDi ng\u01B0\u1EDDi \u0111\u1EC1u \u0111\u01B0\u1EE3c ch\u00E0o \u0111\u00F3n'},
                {w:'for free',vi:'mi\u1EC5n ph\u00ED'},
                {w:'go online',vi:'l\u00EAn m\u1EA1ng'},
                {w:'go out',vi:'ra ngo\u00E0i, \u0111i ch\u01A1i'},
                {w:'have lunch',vi:'\u0103n tr\u01B0a'},
                {w:'make sure',vi:'\u0111\u1EA3m b\u1EA3o, ch\u1EAFc ch\u1EAFn'},
                {w:'opening hours',vi:'gi\u1EDD m\u1EDF c\u1EEDa'},
                {w:'save money',vi:'ti\u1EBFt ki\u1EC7m ti\u1EC1n'},
                {w:'school library',vi:'th\u01B0 vi\u1EC7n tr\u01B0\u1EDDng'},
                {w:'school project',vi:'d\u1EF1 \u00E1n \u1EDF tr\u01B0\u1EDDng'},
                {w:'sports club',vi:'c\u00E2u l\u1EA1c b\u1ED9 th\u1EC3 thao'},
                {w:'this weekend',vi:'cu\u1ED1i tu\u1EA7n n\u00E0y'},
                {w:'train station',vi:'ga t\u00E0u'},
                {w:'be free',vi:'r\u1EA3nh; mi\u1EC5n ph\u00ED'},
                {w:'belong to',vi:'thu\u1ED9c v\u1EC1'},
                {w:'days a week',vi:'ng\u00E0y m\u1ED7i tu\u1EA7n'},
                {w:'pay less',vi:'tr\u1EA3 \u00EDt h\u01A1n'},
                {w:'play football',vi:'ch\u01A1i b\u00F3ng \u0111\u00E1'},
                {w:'at the moment',vi:'hi\u1EC7n t\u1EA1i, l\u00FAc n\u00E0y'},
                {w:'special offer',vi:'\u01B0u \u0111\u00E3i \u0111\u1EB7c bi\u1EC7t'},
                {w:'price of one',vi:'gi\u00E1 c\u1EE7a m\u1ED9t c\u00E1i'},
                {w:'phone number',vi:'s\u1ED1 \u0111i\u1EC7n tho\u1EA1i'},
                {w:'book online',vi:'\u0111\u1EB7t ch\u1ED7 tr\u1EF1c tuy\u1EBFn'},
                {w:'more information',vi:'th\u00EAm th\u00F4ng tin'},
                {w:'pay extra',vi:'tr\u1EA3 th\u00EAm ti\u1EC1n'},
                {w:'give back',vi:'tr\u1EA3 l\u1EA1i'},
                {w:'hand in',vi:'n\u1ED9p (b\u00E0i)'},
                {w:'make friends',vi:'k\u1EBFt b\u1EA1n'},
                {w:'problem with',vi:'v\u1EA5n \u0111\u1EC1 v\u1EDBi'},
                {w:'feel ill',vi:'c\u1EA3m th\u1EA5y \u1ED1m'},
                {w:'swimming pool',vi:'b\u1EC3 b\u01A1i'},
                {w:'homework club',vi:'c\u00E2u l\u1EA1c b\u1ED9 l\u00E0m b\u00E0i t\u1EADp'},
                {w:'football match',vi:'tr\u1EADn b\u00F3ng \u0111\u00E1'}
            ]
        }
    },
    'a2key-reading-p2': {
        name: 'Reading Part 2: Useful Phrases', icon: 'fa-user-group',
        levels: {
            'a2-key': [
                {w:'talk about',vi:'n\u00F3i v\u1EC1'},
                {w:'live in',vi:'s\u1ED1ng \u1EDF'},
                {w:'look at',vi:'nh\u00ECn v\u00E0o'},
                {w:'first time',vi:'l\u1EA7n \u0111\u1EA7u ti\u00EAn'},
                {w:'come from',vi:'\u0111\u1EBFn t\u1EEB'},
                {w:'young people',vi:'ng\u01B0\u1EDDi tr\u1EBB'},
                {w:'because of',vi:'b\u1EDFi v\u00EC, do'},
                {w:'each other',vi:'l\u1EABn nhau'},
                {w:'grow up',vi:'l\u1EDBn l\u00EAn'},
                {w:'in the evening',vi:'v\u00E0o bu\u1ED5i t\u1ED1i'},
                {w:'mum and dad',vi:'b\u1ED1 m\u1EB9'},
                {w:'at the end',vi:'\u1EDF cu\u1ED1i, v\u00E0o cu\u1ED1i'},
                {w:'best friend',vi:'b\u1EA1n th\u00E2n nh\u1EA5t'},
                {w:'different countries',vi:'c\u00E1c n\u01B0\u1EDBc kh\u00E1c nhau'},
                {w:'in the middle',vi:'\u1EDF gi\u1EEFa'},
                {w:'in the morning',vi:'v\u00E0o bu\u1ED5i s\u00E1ng'},
                {w:'new friends',vi:'b\u1EA1n m\u1EDBi'},
                {w:'next to',vi:'b\u00EAn c\u1EA1nh'},
                {w:'piece of',vi:'m\u1ED9t m\u1EA9u, m\u1ED9t mi\u1EBFng'},
                {w:'plan to',vi:'d\u1EF1 \u0111\u1ECBnh'},
                {w:'wake up',vi:'th\u1EE9c d\u1EADy'},
                {w:'a long way',vi:'m\u1ED9t qu\u00E3ng \u0111\u01B0\u1EDDng d\u00E0i'},
                {w:'best thing',vi:'\u0111i\u1EC1u tuy\u1EC7t nh\u1EA5t'},
                {w:'better than',vi:'t\u1ED1t h\u01A1n'},
                {w:'every time',vi:'m\u1ED7i l\u1EA7n'},
                {w:'full of',vi:'\u0111\u1EA7y'},
                {w:'go home',vi:'v\u1EC1 nh\u00E0'},
                {w:'in the city',vi:'\u1EDF th\u00E0nh ph\u1ED1'},
                {w:'in the kitchen',vi:'trong b\u1EBFp'},
                {w:'member of',vi:'th\u00E0nh vi\u00EAn c\u1EE7a'},
                {w:'middle of',vi:'gi\u1EEFa c\u1EE7a'},
                {w:'on the internet',vi:'tr\u00EAn m\u1EA1ng'},
                {w:'photos of',vi:'\u1EA3nh c\u1EE7a'},
                {w:'really good',vi:'r\u1EA5t t\u1ED1t'},
                {w:'something different',vi:'\u0111i\u1EC1u g\u00EC \u0111\u00F3 kh\u00E1c bi\u1EC7t'},
                {w:'back of',vi:'ph\u00EDa sau c\u1EE7a'},
                {w:'do sport',vi:'ch\u01A1i th\u1EC3 thao'},
                {w:'family member',vi:'th\u00E0nh vi\u00EAn gia \u0111\u00ECnh'},
                {w:'get home',vi:'v\u1EC1 \u0111\u1EBFn nh\u00E0'},
                {w:'get up',vi:'th\u1EE9c d\u1EADy, ra kh\u1ECFi gi\u01B0\u1EDDng'},
                {w:'go to bed',vi:'\u0111i ng\u1EE7'},
                {w:'in real life',vi:'ngo\u00E0i \u0111\u1EDDi th\u1EF1c'},
                {w:'in the country',vi:'\u1EDF n\u00F4ng th\u00F4n'},
                {w:'in winter',vi:'v\u00E0o m\u00F9a \u0111\u00F4ng'},
                {w:'local market',vi:'ch\u1EE3 \u0111\u1ECBa ph\u01B0\u01A1ng'},
                {w:'more popular',vi:'ph\u1ED5 bi\u1EBFn h\u01A1n'},
                {w:'much better',vi:'t\u1ED1t h\u01A1n nhi\u1EC1u'},
                {w:'on foot',vi:'\u0111i b\u1ED9'},
                {w:'on the beach',vi:'tr\u00EAn b\u00E3i bi\u1EC3n'},
                {w:'on the computer',vi:'tr\u00EAn m\u00E1y t\u00EDnh'},
                {w:'once a week',vi:'m\u1ED9t l\u1EA7n m\u1ED7i tu\u1EA7n'},
                {w:'perfect for',vi:'ho\u00E0n h\u1EA3o cho'},
                {w:'picture of',vi:'b\u1EE9c tranh v\u1EC1'},
                {w:'read about',vi:'\u0111\u1ECDc v\u1EC1'},
                {w:'side of',vi:'ph\u00EDa b\u00EAn c\u1EE7a'},
                {w:'watch films',vi:'xem phim'},
                {w:'water sports',vi:'th\u1EC3 thao d\u01B0\u1EDBi n\u01B0\u1EDBc'},
                {w:'another country',vi:'m\u1ED9t \u0111\u1EA5t n\u01B0\u1EDBc kh\u00E1c'},
                {w:'books about',vi:'s\u00E1ch v\u1EC1'},
                {w:'buy food',vi:'mua \u0111\u1ED3 \u0103n'},
                {w:'by coach',vi:'b\u1EB1ng xe kh\u00E1ch'},
                {w:'city centre',vi:'trung t\u00E2m th\u00E0nh ph\u1ED1'},
                {w:'dance music',vi:'nh\u1EA1c nh\u1EA3y'},
                {w:'do something different',vi:'l\u00E0m \u0111i\u1EC1u g\u00EC \u0111\u00F3 kh\u00E1c'},
                {w:'enough money',vi:'\u0111\u1EE7 ti\u1EC1n'},
                {w:'every morning',vi:'m\u1ED7i s\u00E1ng'},
                {w:'family and friends',vi:'gia \u0111\u00ECnh v\u00E0 b\u1EA1n b\u00E8'},
                {w:'far from',vi:'xa'},
                {w:'fast food',vi:'\u0111\u1ED3 \u0103n nhanh'},
                {w:'favourite film',vi:'b\u1ED9 phim y\u00EAu th\u00EDch'},
                {w:'favourite sport',vi:'m\u00F4n th\u1EC3 thao y\u00EAu th\u00EDch'},
                {w:'first prize',vi:'gi\u1EA3i nh\u1EA5t'},
                {w:'fruit and vegetables',vi:'rau c\u1EE7 qu\u1EA3'},
                {w:'get lost',vi:'b\u1ECB l\u1EA1c'},
                {w:'go away',vi:'\u0111i xa'},
                {w:'go fishing',vi:'\u0111i c\u00E2u c\u00E1'},
                {w:'great place',vi:'n\u01A1i tuy\u1EC7t v\u1EDDi'},
                {w:'hope to',vi:'hy v\u1ECDng'},
                {w:'ice cream',vi:'kem'},
                {w:'in a band',vi:'trong m\u1ED9t ban nh\u1EA1c'},
                {w:'in front of',vi:'ph\u00EDa tr\u01B0\u1EDBc'},
                {w:'in summer',vi:'v\u00E0o m\u00F9a h\u00E8'},
                {w:'in the park',vi:'trong c\u00F4ng vi\u00EAn'},
                {w:'last summer',vi:'m\u00F9a h\u00E8 n\u0103m ngo\u00E1i'},
                {w:'leave home',vi:'r\u1EDDi nh\u00E0'},
                {w:'less than',vi:'\u00EDt h\u01A1n'},
                {w:'long journey',vi:'chuy\u1EBFn \u0111i d\u00E0i'},
                {w:'on television',vi:'tr\u00EAn tivi'},
                {w:'on the radio',vi:'tr\u00EAn \u0111\u00E0i'},
                {w:'play music',vi:'ch\u01A1i nh\u1EA1c'},
                {w:'play tennis',vi:'ch\u01A1i qu\u1EA7n v\u1EE3t'},
                {w:'school friends',vi:'b\u1EA1n c\u00F9ng tr\u01B0\u1EDDng'},
                {w:'school work',vi:'b\u00E0i v\u1EDF \u1EDF tr\u01B0\u1EDDng'},
                {w:'small village',vi:'ng\u00F4i l\u00E0ng nh\u1ECF'},
                {w:'south of',vi:'ph\u00EDa nam c\u1EE7a'},
                {w:'tennis player',vi:'v\u1EADn \u0111\u1ED9ng vi\u00EAn qu\u1EA7n v\u1EE3t'},
                {w:'town centre',vi:'trung t\u00E2m th\u1ECB tr\u1EA5n'},
                {w:'travel around',vi:'\u0111i du l\u1ECBch kh\u1EAFp n\u01A1i'},
                {w:'win a prize',vi:'gi\u00E0nh gi\u1EA3i th\u01B0\u1EDFng'},
                {w:'write songs',vi:'s\u00E1ng t\u00E1c b\u00E0i h\u00E1t'}
            ]
        }
    },
    'a2key-reading-p3': {
        name: 'Reading Part 3: Useful Phrases', icon: 'fa-book-open',
        levels: {
            'a2-key': [
                {w:'a lot of',vi:'nhi\u1EC1u'},
                {w:'spend time',vi:'d\u00E0nh th\u1EDDi gian'},
                {w:'learn about',vi:'t\u00ECm hi\u1EC3u v\u1EC1'},
                {w:'other people',vi:'nh\u1EEFng ng\u01B0\u1EDDi kh\u00E1c'},
                {w:'talk to',vi:'n\u00F3i chuy\u1EC7n v\u1EDBi'},
                {w:'think about',vi:'ngh\u0129 v\u1EC1'},
                {w:'at school',vi:'\u1EDF tr\u01B0\u1EDDng'},
                {w:'of course',vi:'t\u1EA5t nhi\u00EAn'},
                {w:'one day',vi:'m\u1ED9t ng\u00E0y n\u00E0o \u0111\u00F3'},
                {w:'in the future',vi:'trong t\u01B0\u01A1ng lai'},
                {w:'some people',vi:'m\u1ED9t s\u1ED1 ng\u01B0\u1EDDi'},
                {w:'a bit',vi:'m\u1ED9t ch\u00FAt'},
                {w:'good at',vi:'gi\u1ECFi v\u1EC1'},
                {w:'in the world',vi:'tr\u00EAn th\u1EBF gi\u1EDBi'},
                {w:'learn to',vi:'h\u1ECDc (c\u00E1ch l\u00E0m g\u00EC)'},
                {w:'all over',vi:'kh\u1EAFp n\u01A1i'},
                {w:'at home',vi:'\u1EDF nh\u00E0'},
                {w:'hard to',vi:'kh\u00F3 \u0111\u1EC3'},
                {w:'important thing',vi:'\u0111i\u1EC1u quan tr\u1ECDng'},
                {w:'listen to',vi:'nghe'},
                {w:'on your own',vi:'m\u1ED9t m\u00ECnh, t\u1EF1 m\u00ECnh'},
                {w:'get a job',vi:'ki\u1EBFm \u0111\u01B0\u1EE3c vi\u1EC7c l\u00E0m'},
                {w:'go to school',vi:'\u0111i h\u1ECDc'},
                {w:'group of',vi:'nh\u00F3m'},
                {w:'look after',vi:'ch\u0103m s\u00F3c'},
                {w:'lots of people',vi:'r\u1EA5t nhi\u1EC1u ng\u01B0\u1EDDi'},
                {w:'many people',vi:'nhi\u1EC1u ng\u01B0\u1EDDi'},
                {w:'meet people',vi:'g\u1EB7p g\u1EE1 m\u1ECDi ng\u01B0\u1EDDi'},
                {w:'most important',vi:'quan tr\u1ECDng nh\u1EA5t'},
                {w:'much time',vi:'nhi\u1EC1u th\u1EDDi gian'},
                {w:'too much',vi:'qu\u00E1 nhi\u1EC1u (kh\u00F4ng \u0111\u1EBFm \u0111\u01B0\u1EE3c)'},
                {w:'work with',vi:'l\u00E0m vi\u1EC7c v\u1EDBi'},
                {w:'write about',vi:'vi\u1EBFt v\u1EC1'},
                {w:'at night',vi:'v\u00E0o ban \u0111\u00EAm'},
                {w:'at university',vi:'\u1EDF tr\u01B0\u1EDDng \u0111\u1EA1i h\u1ECDc'},
                {w:'do well',vi:'l\u00E0m t\u1ED1t'},
                {w:'earn money',vi:'ki\u1EBFm ti\u1EC1n (nh\u1EDD l\u00E0m vi\u1EC7c)'},
                {w:'good thing',vi:'\u0111i\u1EC1u t\u1ED1t'},
                {w:'leave school',vi:'ra tr\u01B0\u1EDDng, th\u00F4i h\u1ECDc'},
                {w:'make money',vi:'ki\u1EBFm ra ti\u1EC1n, l\u00E0m ra ti\u1EC1n'},
                {w:'more fun',vi:'vui h\u01A1n'},
                {w:'a few hours',vi:'v\u00E0i gi\u1EDD'},
                {w:'feel sad',vi:'c\u1EA3m th\u1EA5y bu\u1ED3n'},
                {w:'get better',vi:'tr\u1EDF n\u00EAn t\u1ED1t h\u01A1n; kh\u1ECFe l\u1EA1i'},
                {w:'give advice',vi:'\u0111\u01B0a ra l\u1EDDi khuy\u00EAn'},
                {w:'how to make',vi:'c\u00E1ch l\u00E0m'},
                {w:'job with',vi:'c\u00F4ng vi\u1EC7c v\u1EDBi'},
                {w:'more time',vi:'nhi\u1EC1u th\u1EDDi gian h\u01A1n'},
                {w:'on the way',vi:'tr\u00EAn \u0111\u01B0\u1EDDng'},
                {w:'think of',vi:'ngh\u0129 \u0111\u1EBFn, ngh\u0129 ra'},
                {w:'work hard',vi:'l\u00E0m vi\u1EC7c ch\u0103m ch\u1EC9'},
                {w:'advice about',vi:'l\u1EDDi khuy\u00EAn v\u1EC1'},
                {w:'arrive at',vi:'\u0111\u1EBFn (n\u01A1i n\u00E0o)'},
                {w:'at the museum',vi:'\u1EDF b\u1EA3o t\u00E0ng'},
                {w:'computer games',vi:'tr\u00F2 ch\u01A1i m\u00E1y t\u00EDnh'},
                {w:'excited about',vi:'h\u00E0o h\u1EE9ng v\u1EC1'},
                {w:'few months',vi:'v\u00E0i th\u00E1ng'},
                {w:'go back',vi:'quay l\u1EA1i'},
                {w:'happy to',vi:'vui l\u00F2ng'},
                {w:'important to',vi:'quan tr\u1ECDng \u0111\u1ED1i v\u1EDBi'},
                {w:'look like',vi:'tr\u00F4ng gi\u1ED1ng'},
                {w:'most interesting',vi:'th\u00FA v\u1ECB nh\u1EA5t'},
                {w:'much more',vi:'nhi\u1EC1u h\u01A1n n\u1EEFa'},
                {w:'next time',vi:'l\u1EA7n sau'},
                {w:'six months',vi:'s\u00E1u th\u00E1ng'},
                {w:'start playing',vi:'b\u1EAFt \u0111\u1EA7u ch\u01A1i'},
                {w:'surprised by',vi:'ng\u1EA1c nhi\u00EAn b\u1EDFi'},
                {w:'together with',vi:'c\u00F9ng v\u1EDBi'},
                {w:'too many',vi:'qu\u00E1 nhi\u1EC1u (\u0111\u1EBFm \u0111\u01B0\u1EE3c)'},
                {w:'too young',vi:'qu\u00E1 nh\u1ECF tu\u1ED5i'},
                {w:'top of',vi:'\u0111\u1EC9nh c\u1EE7a'},
                {w:'types of',vi:'c\u00E1c lo\u1EA1i'},
                {w:'write a book',vi:'vi\u1EBFt m\u1ED9t cu\u1ED1n s\u00E1ch'},
                {w:'afraid of',vi:'s\u1EE3'},
                {w:'buy things',vi:'mua \u0111\u1ED3'},
                {w:'by car',vi:'b\u1EB1ng \u00F4 t\u00F4'},
                {w:'enough time',vi:'\u0111\u1EE7 th\u1EDDi gian'},
                {w:'family holiday',vi:'k\u1EF3 ngh\u1EC9 gia \u0111\u00ECnh'},
                {w:'famous people',vi:'ng\u01B0\u1EDDi n\u1ED5i ti\u1EBFng'},
                {w:'favourite place',vi:'n\u01A1i y\u00EAu th\u00EDch'},
                {w:'for fun',vi:'cho vui'},
                {w:'hard work',vi:'s\u1EF1 ch\u0103m ch\u1EC9, c\u00F4ng vi\u1EC7c v\u1EA5t v\u1EA3'},
                {w:'have problems',vi:'g\u1EB7p v\u1EA5n \u0111\u1EC1'},
                {w:'hear about',vi:'nghe n\u00F3i v\u1EC1'},
                {w:'hotel room',vi:'ph\u00F2ng kh\u00E1ch s\u1EA1n'},
                {w:'in the afternoon',vi:'v\u00E0o bu\u1ED5i chi\u1EC1u'},
                {w:'in the summer',vi:'v\u00E0o m\u00F9a h\u00E8'},
                {w:'know about',vi:'bi\u1EBFt v\u1EC1'},
                {w:'listen to music',vi:'nghe nh\u1EA1c'},
                {w:'many countries',vi:'nhi\u1EC1u qu\u1ED1c gia'},
                {w:'more interesting',vi:'th\u00FA v\u1ECB h\u01A1n'},
                {w:'music teacher',vi:'gi\u00E1o vi\u00EAn \u00E2m nh\u1EA1c'},
                {w:'play the guitar',vi:'ch\u01A1i \u0111\u00E0n ghi-ta'},
                {w:'primary school',vi:'tr\u01B0\u1EDDng ti\u1EC3u h\u1ECDc'},
                {w:'put on',vi:'m\u1EB7c v\u00E0o'},
                {w:'rock music',vi:'nh\u1EA1c rock'},
                {w:'study at',vi:'h\u1ECDc t\u1EA1i'},
                {w:'video games',vi:'tr\u00F2 ch\u01A1i \u0111i\u1EC7n t\u1EED'},
                {w:'watch TV',vi:'xem tivi'},
                {w:'win a competition',vi:'th\u1EAFng m\u1ED9t cu\u1ED9c thi'}
            ]
        }
    },
    'a2key-reading-p4': {
        name: 'Reading Part 4: Useful Phrases', icon: 'fa-newspaper',
        levels: {
            'a2-key': [
                {w:'decide to',vi:'quy\u1EBFt \u0111\u1ECBnh'},
                {w:'for example',vi:'v\u00ED d\u1EE5'},
                {w:'have fun',vi:'vui v\u1EBB'},
                {w:'part of',vi:'m\u1ED9t ph\u1EA7n c\u1EE7a'},
                {w:'age of',vi:'tu\u1ED5i c\u1EE7a'},
                {w:'born in',vi:'sinh ra \u1EDF'},
                {w:'every year',vi:'m\u1ED7i n\u0103m'},
                {w:'more than',vi:'nhi\u1EC1u h\u01A1n'},
                {w:'work in',vi:'l\u00E0m vi\u1EC7c \u1EDF'},
                {w:'around the world',vi:'kh\u1EAFp th\u1EBF gi\u1EDBi'},
                {w:'number of',vi:'s\u1ED1 l\u01B0\u1EE3ng'},
                {w:'work on',vi:'l\u00E0m (vi\u1EC7c g\u00EC, d\u1EF1 \u00E1n)'},
                {w:'all the time',vi:'l\u00FAc n\u00E0o c\u0169ng'},
                {w:'possible to',vi:'c\u00F3 th\u1EC3'},
                {w:'as well as',vi:'c\u0169ng nh\u01B0'},
                {w:'become famous',vi:'tr\u1EDF n\u00EAn n\u1ED5i ti\u1EBFng'},
                {w:'become popular',vi:'tr\u1EDF n\u00EAn ph\u1ED5 bi\u1EBFn'},
                {w:'difficult to',vi:'kh\u00F3 \u0111\u1EC3'},
                {w:'easy to',vi:'d\u1EC5 \u0111\u1EC3'},
                {w:'good idea',vi:'\u00FD ki\u1EBFn hay'},
                {w:'in the past',vi:'trong qu\u00E1 kh\u1EE9'},
                {w:'last week',vi:'tu\u1EA7n tr\u01B0\u1EDBc'},
                {w:'last year',vi:'n\u0103m ngo\u00E1i'},
                {w:'most people',vi:'h\u1EA7u h\u1EBFt m\u1ECDi ng\u01B0\u1EDDi'},
                {w:'move to',vi:'chuy\u1EC3n \u0111\u1EBFn'},
                {w:'on TV',vi:'tr\u00EAn tivi'},
                {w:'such as',vi:'ch\u1EB3ng h\u1EA1n nh\u01B0'},
                {w:'these days',vi:'ng\u00E0y nay'},
                {w:'thousands of',vi:'h\u00E0ng ngh\u00ECn'},
                {w:'work as',vi:'l\u00E0m ngh\u1EC1'},
                {w:'years ago',vi:'nhi\u1EC1u n\u0103m tr\u01B0\u1EDBc'},
                {w:'also called',vi:'c\u00F2n \u0111\u01B0\u1EE3c g\u1ECDi l\u00E0'},
                {w:'as a child',vi:'khi c\u00F2n nh\u1ECF'},
                {w:'at least',vi:'\u00EDt nh\u1EA5t'},
                {w:'back home',vi:'tr\u1EDF v\u1EC1 nh\u00E0, \u1EDF qu\u00EA nh\u00E0'},
                {w:'bad weather',vi:'th\u1EDDi ti\u1EBFt x\u1EA5u'},
                {w:'board games',vi:'tr\u00F2 ch\u01A1i c\u1EDD b\u00E0n'},
                {w:'close to',vi:'g\u1EA7n'},
                {w:'days later',vi:'v\u00E0i ng\u00E0y sau'},
                {w:'different from',vi:'kh\u00E1c v\u1EDBi'},
                {w:'each day',vi:'m\u1ED7i ng\u00E0y'},
                {w:'famous for',vi:'n\u1ED5i ti\u1EBFng v\u1EC1'},
                {w:'famous player',vi:'c\u1EA7u th\u1EE7 n\u1ED5i ti\u1EBFng'},
                {w:'fan of',vi:'ng\u01B0\u1EDDi h\u00E2m m\u1ED9'},
                {w:'few weeks',vi:'v\u00E0i tu\u1EA7n'},
                {w:'find food',vi:'t\u00ECm th\u1EE9c \u0103n'},
                {w:'free time',vi:'th\u1EDDi gian r\u1EA3nh'},
                {w:'get bored',vi:'ch\u00E1n'},
                {w:'go camping',vi:'\u0111i c\u1EAFm tr\u1EA1i'},
                {w:'great way',vi:'c\u00E1ch tuy\u1EC7t v\u1EDDi'},
                {w:'history of',vi:'l\u1ECBch s\u1EED c\u1EE7a'},
                {w:'hundreds of',vi:'h\u00E0ng tr\u0103m'},
                {w:'idea for',vi:'\u00FD t\u01B0\u1EDFng cho'},
                {w:'in the end',vi:'cu\u1ED1i c\u00F9ng'},
                {w:'love of',vi:'t\u00ECnh y\u00EAu v\u1EDBi'},
                {w:'made of',vi:'l\u00E0m b\u1EB1ng'},
                {w:'make clothes',vi:'may qu\u1EA7n \u00E1o'},
                {w:'make someone laugh',vi:'l\u00E0m ai \u0111\u00F3 c\u01B0\u1EDDi'},
                {w:'most famous',vi:'n\u1ED5i ti\u1EBFng nh\u1EA5t'},
                {w:'most popular',vi:'ph\u1ED5 bi\u1EBFn nh\u1EA5t'},
                {w:'museum of',vi:'b\u1EA3o t\u00E0ng'},
                {w:'on stage',vi:'tr\u00EAn s\u00E2n kh\u1EA5u'},
                {w:'once a year',vi:'m\u1ED7i n\u0103m m\u1ED9t l\u1EA7n'},
                {w:'open daily',vi:'m\u1EDF c\u1EEDa h\u00E0ng ng\u00E0y'},
                {w:'place to',vi:'n\u01A1i \u0111\u1EC3'},
                {w:'play sport',vi:'ch\u01A1i th\u1EC3 thao'},
                {w:'pop star',vi:'ng\u00F4i sao nh\u1EA1c pop'},
                {w:'popular with',vi:'\u0111\u01B0\u1EE3c \u01B0a chu\u1ED9ng b\u1EDFi'},
                {w:'small group',vi:'nh\u00F3m nh\u1ECF'},
                {w:'start work',vi:'b\u1EAFt \u0111\u1EA7u l\u00E0m vi\u1EC7c'},
                {w:'straight after',vi:'ngay sau'},
                {w:'summer camp',vi:'tr\u1EA1i h\u00E8'},
                {w:'university of',vi:'tr\u01B0\u1EDDng \u0111\u1EA1i h\u1ECDc'},
                {w:'useful to',vi:'h\u1EEFu \u00EDch cho'},
                {w:'work for',vi:'l\u00E0m vi\u1EC7c cho'},
                {w:'all year',vi:'c\u1EA3 n\u0103m'},
                {w:'catch the ferry',vi:'b\u1EAFt ph\u00E0'},
                {w:'change your career',vi:'\u0111\u1ED5i ngh\u1EC1'},
                {w:'continue your studies',vi:'ti\u1EBFp t\u1EE5c vi\u1EC7c h\u1ECDc'},
                {w:'delicious food',vi:'\u0111\u1ED3 \u0103n ngon'},
                {w:'early age',vi:'tu\u1ED5i nh\u1ECF'},
                {w:'favourite food',vi:'m\u00F3n \u0103n y\u00EAu th\u00EDch'},
                {w:'first of all',vi:'tr\u01B0\u1EDBc h\u1EBFt'},
                {w:'follow the rules',vi:'tu\u00E2n theo quy t\u1EAFc'},
                {w:'fully booked',vi:'h\u1EBFt ch\u1ED7'},
                {w:'good weather',vi:'th\u1EDDi ti\u1EBFt \u0111\u1EB9p'},
                {w:'grow plants',vi:'tr\u1ED3ng c\u00E2y'},
                {w:'high school',vi:'tr\u01B0\u1EDDng trung h\u1ECDc'},
                {w:'in total',vi:'t\u1ED5ng c\u1ED9ng'},
                {w:'make a mistake',vi:'m\u1EAFc l\u1ED7i'},
                {w:'Olympic Games',vi:'Th\u1EBF v\u1EADn h\u1ED9i Olympic'},
                {w:'own business',vi:'c\u00F4ng vi\u1EC7c kinh doanh ri\u00EAng'},
                {w:'plant a tree',vi:'tr\u1ED3ng m\u1ED9t c\u00E1i c\u00E2y'},
                {w:'receive a prize',vi:'nh\u1EADn gi\u1EA3i th\u01B0\u1EDFng'},
                {w:'save time',vi:'ti\u1EBFt ki\u1EC7m th\u1EDDi gian'},
                {w:'stay the night',vi:'\u1EDF l\u1EA1i qua \u0111\u00EAm'},
                {w:'summer holidays',vi:'k\u1EF3 ngh\u1EC9 h\u00E8'},
                {w:'summer job',vi:'vi\u1EC7c l\u00E0m m\u00F9a h\u00E8'},
                {w:'tell stories',vi:'k\u1EC3 chuy\u1EC7n'},
                {w:'try on',vi:'m\u1EB7c th\u1EED'}
            ]
        }
    },
    'a2key-reading-p5': {
        name: 'Reading Part 5: Useful Phrases', icon: 'fa-envelope-open-text',
        levels: {
            'a2-key': [
                {w:'would you like',vi:'b\u1EA1n c\u00F3 mu\u1ED1n'},
                {w:'can\'t wait',vi:'r\u1EA5t mong ch\u1EDD'},
                {w:'go shopping',vi:'\u0111i mua s\u1EAFm'},
                {w:'great time',vi:'kho\u1EA3ng th\u1EDDi gian tuy\u1EC7t v\u1EDDi'},
                {w:'kind of',vi:'lo\u1EA1i'},
                {w:'new house',vi:'ng\u00F4i nh\u00E0 m\u1EDBi'},
                {w:'write back',vi:'vi\u1EBFt th\u01B0 tr\u1EA3 l\u1EDDi'},
                {w:'as soon as',vi:'ngay khi'},
                {w:'at first',vi:'l\u00FAc \u0111\u1EA7u'},
                {w:'go swimming',vi:'\u0111i b\u01A1i'},
                {w:'how about',vi:'th\u1EBF c\u00F2n... th\u00EC sao'},
                {w:'in fact',vi:'th\u1EF1c ra'},
                {w:'long time',vi:'th\u1EDDi gian d\u00E0i'},
                {w:'on holiday',vi:'\u0111i ngh\u1EC9'},
                {w:'really nice',vi:'r\u1EA5t \u0111\u1EB9p, r\u1EA5t t\u1ED1t'},
                {w:'see you soon',vi:'h\u1EB9n s\u1EDBm g\u1EB7p l\u1EA1i'},
                {w:'take photos',vi:'ch\u1EE5p \u1EA3nh'},
                {w:'thank you for',vi:'c\u1EA3m \u01A1n v\u00EC'},
                {w:'almost every day',vi:'g\u1EA7n nh\u01B0 m\u1ED7i ng\u00E0y'},
                {w:'away from',vi:'c\u00E1ch xa'},
                {w:'by the way',vi:'nh\u00E2n ti\u1EC7n'},
                {w:'come with',vi:'\u0111i c\u00F9ng'},
                {w:'ever been',vi:'\u0111\u00E3 t\u1EEBng \u0111\u1EBFn'},
                {w:'great idea',vi:'\u00FD t\u01B0\u1EDFng tuy\u1EC7t v\u1EDDi'},
                {w:'great view',vi:'c\u1EA3nh \u0111\u1EB9p'},
                {w:'moved into',vi:'\u0111\u00E3 chuy\u1EC3n v\u00E0o'},
                {w:'view of',vi:'quang c\u1EA3nh'},
                {w:'a lot bigger',vi:'l\u1EDBn h\u01A1n nhi\u1EC1u'},
                {w:'any news',vi:'c\u00F3 tin g\u00EC m\u1EDBi'},
                {w:'as much as',vi:'nhi\u1EC1u nh\u01B0'},
                {w:'as you know',vi:'nh\u01B0 b\u1EA1n bi\u1EBFt'},
                {w:'at the airport',vi:'\u1EDF s\u00E2n bay'},
                {w:'back to school',vi:'tr\u1EDF l\u1EA1i tr\u01B0\u1EDDng'},
                {w:'beach volleyball',vi:'b\u00F3ng chuy\u1EC1n b\u00E3i bi\u1EC3n'},
                {w:'best wishes',vi:'th\u00E2n ch\u00FAc (cu\u1ED1i th\u01B0)'},
                {w:'bigger than',vi:'l\u1EDBn h\u01A1n'},
                {w:'capital city',vi:'th\u1EE7 \u0111\u00F4'},
                {w:'come and stay',vi:'\u0111\u1EBFn \u1EDF ch\u01A1i'},
                {w:'come with us',vi:'\u0111i c\u00F9ng ch\u00FAng t\u00F4i'},
                {w:'don\'t worry',vi:'\u0111\u1EEBng lo'},
                {w:'for the weekend',vi:'cho d\u1ECBp cu\u1ED1i tu\u1EA7n'},
                {w:'get back',vi:'tr\u1EDF v\u1EC1'},
                {w:'have a barbecue',vi:'t\u1ED5 ch\u1EE9c ti\u1EC7c n\u01B0\u1EDBng'},
                {w:'have a party',vi:'t\u1ED5 ch\u1EE9c ti\u1EC7c'},
                {w:'in my town',vi:'\u1EDF th\u1ECB tr\u1EA5n c\u1EE7a t\u00F4i'},
                {w:'in the countryside',vi:'\u1EDF v\u00F9ng n\u00F4ng th\u00F4n'},
                {w:'in the sea',vi:'\u1EDF bi\u1EC3n'},
                {w:'just moved',vi:'v\u1EEBa m\u1EDBi chuy\u1EC3n \u0111\u1EBFn'},
                {w:'last month',vi:'th\u00E1ng tr\u01B0\u1EDBc'},
                {w:'lots of fun',vi:'r\u1EA5t vui'},
                {w:'near the sea',vi:'g\u1EA7n bi\u1EC3n'},
                {w:'new school',vi:'tr\u01B0\u1EDDng m\u1EDBi'},
                {w:'next year',vi:'n\u0103m sau'},
                {w:'on a trip',vi:'trong m\u1ED9t chuy\u1EBFn \u0111i'},
                {w:'really enjoy',vi:'r\u1EA5t th\u00EDch'},
                {w:'really excited',vi:'r\u1EA5t h\u00E1o h\u1EE9c'},
                {w:'school bus',vi:'xe bu\u00FDt tr\u01B0\u1EDDng h\u1ECDc'},
                {w:'school holiday',vi:'k\u1EF3 ngh\u1EC9 c\u1EE7a tr\u01B0\u1EDDng'},
                {w:'small town',vi:'th\u1ECB tr\u1EA5n nh\u1ECF'},
                {w:'speak soon',vi:'s\u1EDBm n\u00F3i chuy\u1EC7n nh\u00E9'},
                {w:'stay at',vi:'\u1EDF t\u1EA1i'},
                {w:'stay with',vi:'\u1EDF c\u00F9ng'},
                {w:'take off',vi:'c\u1EDFi ra; c\u1EA5t c\u00E1nh'},
                {w:'ten minutes',vi:'m\u01B0\u1EDDi ph\u00FAt'},
                {w:'thanks again',vi:'c\u1EA3m \u01A1n l\u1EA7n n\u1EEFa'},
                {w:'things to do',vi:'nh\u1EEFng vi\u1EC7c \u0111\u1EC3 l\u00E0m'},
                {w:'travel to',vi:'\u0111i \u0111\u1EBFn'},
                {w:'trip to',vi:'chuy\u1EBFn \u0111i t\u1EDBi'},
                {w:'welcome to',vi:'ch\u00E0o m\u1EEBng \u0111\u1EBFn'},
                {w:'worried about',vi:'lo l\u1EAFng v\u1EC1'},
                {w:'write soon',vi:'s\u1EDBm vi\u1EBFt th\u01B0 nh\u00E9'},
                {w:'at the back',vi:'\u1EDF ph\u00EDa sau'},
                {w:'by bike',vi:'b\u1EB1ng xe \u0111\u1EA1p'},
                {w:'by bus',vi:'b\u1EB1ng xe bu\u00FDt'},
                {w:'by train',vi:'b\u1EB1ng t\u00E0u h\u1ECFa'},
                {w:'cheaper than',vi:'r\u1EBB h\u01A1n'},
                {w:'come and visit',vi:'\u0111\u1EBFn th\u0103m'},
                {w:'come home',vi:'v\u1EC1 nh\u00E0'},
                {w:'feel strange',vi:'c\u1EA3m th\u1EA5y l\u1EA1'},
                {w:'get married',vi:'k\u1EBFt h\u00F4n'},
                {w:'get off',vi:'xu\u1ED1ng xe'},
                {w:'get up early',vi:'d\u1EADy s\u1EDBm'},
                {w:'good luck',vi:'ch\u00FAc may m\u1EAFn'},
                {w:'good marks',vi:'\u0111i\u1EC3m t\u1ED1t'},
                {w:'hear from',vi:'nh\u1EADn \u0111\u01B0\u1EE3c tin t\u1EEB'},
                {w:'in the garden',vi:'trong v\u01B0\u1EDDn'},
                {w:'last night',vi:'t\u1ED1i qua'},
                {w:'last weekend',vi:'cu\u1ED1i tu\u1EA7n tr\u01B0\u1EDBc'},
                {w:'long walk',vi:'cu\u1ED9c \u0111i b\u1ED9 d\u00E0i'},
                {w:'look forward to',vi:'mong ch\u1EDD'},
                {w:'minutes away',vi:'c\u00E1ch v\u00E0i ph\u00FAt'},
                {w:'nice to see',vi:'r\u1EA5t vui \u0111\u01B0\u1EE3c g\u1EB7p'},
                {w:'not far away',vi:'kh\u00F4ng xa'},
                {w:'piano lessons',vi:'l\u1EDBp h\u1ECDc piano'},
                {w:'practise your English',vi:'luy\u1EC7n ti\u1EBFng Anh'},
                {w:'see you tomorrow',vi:'h\u1EB9n g\u1EB7p ng\u00E0y mai'},
                {w:'shopping centre',vi:'trung t\u00E2m mua s\u1EAFm'},
                {w:'too expensive',vi:'qu\u00E1 \u0111\u1EAFt'},
                {w:'too far',vi:'qu\u00E1 xa'},
                {w:'twice a week',vi:'hai l\u1EA7n m\u1ED9t tu\u1EA7n'}
            ]
        }
    },
    'a2key-listening-p1': {
        name: 'Listening Part 1: Useful Phrases', icon: 'fa-headphones',
        levels: {
            'a2-key': [
                {w:'I wanted to',vi:'t\u00F4i \u0111\u00E3 mu\u1ED1n',g:'t'},
                {w:'what about',vi:'c\u00F2n... th\u00EC sao',g:'t'},
                {w:'how about',vi:'th\u1EBF c\u00F2n... th\u00EC sao',g:'t'},
                {w:'didn\'t you',vi:'b\u1EA1n \u0111\u00E3... ph\u1EA3i kh\u00F4ng',g:'t'},
                {w:'last time',vi:'l\u1EA7n tr\u01B0\u1EDBc',g:'t'},
                {w:'I\'d love to',vi:'t\u00F4i r\u1EA5t mu\u1ED1n',g:'t'},
                {w:'I\'m not sure',vi:'t\u00F4i kh\u00F4ng ch\u1EAFc',g:'t'},
                {w:'would you like',vi:'b\u1EA1n c\u00F3 mu\u1ED1n',g:'t'},
                {w:'I thought it',vi:'t\u00F4i \u0111\u00E3 ngh\u0129 n\u00F3',g:'t'},
                {w:'shall I',vi:'t\u00F4i... nh\u00E9?',g:'t'},
                {w:'I thought about',vi:'t\u00F4i \u0111\u00E3 ngh\u0129 \u0111\u1EBFn',g:'t'},
                {w:'I usually',vi:'t\u00F4i th\u01B0\u1EDDng',g:'t'},
                {w:'do you mean',vi:'\u00FD b\u1EA1n l\u00E0',g:'t'},
                {w:'isn\'t it',vi:'ph\u1EA3i kh\u00F4ng',g:'t'},
                {w:'too busy',vi:'qu\u00E1 b\u1EADn',g:'t'},
                {w:'too hot',vi:'qu\u00E1 n\u00F3ng',g:'t'},
                {w:'it might rain',vi:'tr\u1EDDi c\u00F3 th\u1EC3 m\u01B0a',g:'t'},
                {w:'before that',vi:'tr\u01B0\u1EDBc \u0111\u00F3',g:'t'},
                {w:'weren\'t any',vi:'kh\u00F4ng c\u00F3 c\u00E1i n\u00E0o',g:'t'},
                {w:'not that one',vi:'kh\u00F4ng ph\u1EA3i c\u00E1i \u0111\u00F3',g:'t'},
                {w:'have you checked',vi:'b\u1EA1n \u0111\u00E3 ki\u1EC3m tra ch\u01B0a',g:'t'},
                {w:'usual problem',vi:'v\u1EA5n \u0111\u1EC1 th\u01B0\u1EDDng g\u1EB7p',g:'t'},
                {w:'last summer',vi:'m\u00F9a h\u00E8 n\u0103m ngo\u00E1i',g:'t'},
                {w:'another term',vi:'m\u1ED9t h\u1ECDc k\u1EF3 kh\u00E1c',g:'t'},
                {w:'not all mine',vi:'kh\u00F4ng ph\u1EA3i t\u1EA5t c\u1EA3 l\u00E0 c\u1EE7a t\u00F4i',g:'t'},
                {w:'but not this',vi:'nh\u01B0ng kh\u00F4ng ph\u1EA3i c\u00E1i n\u00E0y',g:'t'},
                {w:'a bit like',vi:'h\u01A1i gi\u1ED1ng',g:'t'},
                {w:'I couldn\'t find',vi:'t\u00F4i kh\u00F4ng t\u00ECm th\u1EA5y',g:'t'},
                {w:'quite expensive',vi:'kh\u00E1 \u0111\u1EAFt',g:'t'},
                {w:'or perhaps',vi:'ho\u1EB7c c\u00F3 l\u1EBD',g:'t'},
                {w:'actually',vi:'th\u1EADt ra',g:'s'},
                {w:'instead',vi:'thay v\u00E0o \u0111\u00F3',g:'s'},
                {w:'you\'re right',vi:'b\u1EA1n n\u00F3i \u0111\u00FAng',g:'s'},
                {w:'good idea',vi:'\u00FD hay \u0111\u1EA5y',g:'s'},
                {w:'at least',vi:'\u00EDt nh\u1EA5t',g:'s'},
                {w:'my favourite',vi:'c\u00E1i t\u00F4i th\u00EDch nh\u1EA5t',g:'s'},
                {w:'let\'s go',vi:'\u0111i th\u00F4i',g:'s'},
                {w:'that\'s right',vi:'\u0111\u00FAng r\u1ED3i',g:'s'},
                {w:'OK then',vi:'v\u1EADy th\u00EC \u0111\u01B0\u1EE3c',g:'s'},
                {w:'I really like',vi:'t\u00F4i r\u1EA5t th\u00EDch',g:'s'},
                {w:'I decided to',vi:'t\u00F4i \u0111\u00E3 quy\u1EBFt \u0111\u1ECBnh',g:'s'},
                {w:'let\'s get',vi:'h\u00E3y l\u1EA5y, h\u00E3y mua',g:'s'},
                {w:'so I went',vi:'v\u00EC th\u1EBF t\u00F4i \u0111\u00E3 \u0111i',g:'s'},
                {w:'sounds good',vi:'nghe hay \u0111\u1EA5y',g:'s'},
                {w:'same as last',vi:'gi\u1ED1ng nh\u01B0 l\u1EA7n tr\u01B0\u1EDBc',g:'s'},
                {w:'let\'s watch',vi:'h\u00E3y xem',g:'s'},
                {w:'why don\'t we',vi:'sao ch\u00FAng ta kh\u00F4ng',g:'s'},
                {w:'I need some',vi:'t\u00F4i c\u1EA7n m\u1ED9t \u00EDt',g:'s'},
                {w:'but I got',vi:'nh\u01B0ng t\u00F4i \u0111\u00E3 mua \u0111\u01B0\u1EE3c',g:'s'},
                {w:'so I got',vi:'v\u00EC v\u1EADy t\u00F4i \u0111\u00E3 l\u1EA5y',g:'s'},
                {w:'so I chose',vi:'v\u00EC v\u1EADy t\u00F4i \u0111\u00E3 ch\u1ECDn',g:'s'},
                {w:'we decided to',vi:'ch\u00FAng t\u00F4i \u0111\u00E3 quy\u1EBFt \u0111\u1ECBnh',g:'s'},
                {w:'let\'s meet',vi:'h\u00E3y g\u1EB7p nhau',g:'s'},
                {w:'let\'s do that',vi:'h\u00E3y l\u00E0m th\u1EBF \u0111i',g:'s'},
                {w:'just what I',vi:'\u0111\u00FAng th\u1EE9 t\u00F4i',g:'s'},
                {w:'I\'ll have the',vi:'t\u00F4i s\u1EBD l\u1EA5y c\u00E1i',g:'s'},
                {w:'I\'ll get that',vi:'t\u00F4i s\u1EBD l\u1EA5y c\u00E1i \u0111\u00F3',g:'s'},
                {w:'the other one',vi:'c\u00E1i c\u00F2n l\u1EA1i',g:'s'},
                {w:'I just need',vi:'t\u00F4i ch\u1EC9 c\u1EA7n',g:'s'},
                {w:'so we did',vi:'v\u1EADy l\u00E0 ch\u00FAng t\u00F4i \u0111\u00E3 l\u00E0m',g:'s'},
                {w:'next to',vi:'b\u00EAn c\u1EA1nh',g:'c'},
                {w:'look at',vi:'nh\u00ECn v\u00E0o',g:'c'},
                {w:'look for',vi:'t\u00ECm ki\u1EBFm',g:'c'},
                {w:'go swimming',vi:'\u0111i b\u01A1i',g:'c'},
                {w:'birthday party',vi:'ti\u1EC7c sinh nh\u1EADt',g:'c'},
                {w:'this afternoon',vi:'chi\u1EC1u nay',g:'c'},
                {w:'last night',vi:'t\u1ED1i qua',g:'c'},
                {w:'blonde hair',vi:'t\u00F3c v\u00E0ng',g:'c'},
                {w:'look tired',vi:'tr\u00F4ng m\u1EC7t m\u1ECFi',g:'c'},
                {w:'play football',vi:'ch\u01A1i b\u00F3ng \u0111\u00E1',g:'c'},
                {w:'picture of',vi:'b\u1EE9c tranh v\u1EC1',g:'c'},
                {w:'next time',vi:'l\u1EA7n sau',g:'c'},
                {w:'play tennis',vi:'ch\u01A1i qu\u1EA7n v\u1EE3t',g:'c'},
                {w:'wake up',vi:'th\u1EE9c d\u1EADy',g:'c'},
                {w:'bus stop',vi:'tr\u1EA1m xe bu\u00FDt',g:'c'},
                {w:'this morning',vi:'s\u00E1ng nay',g:'c'},
                {w:'go out',vi:'ra ngo\u00E0i',g:'c'},
                {w:'have lunch',vi:'\u0103n tr\u01B0a',g:'c'},
                {w:'take photos',vi:'ch\u1EE5p \u1EA3nh',g:'c'},
                {w:'pick up',vi:'\u0111\u00F3n; nh\u1EB7t l\u00EAn',g:'c'},
                {w:'railway station',vi:'ga xe l\u1EEDa',g:'c'},
                {w:'sports centre',vi:'trung t\u00E2m th\u1EC3 thao',g:'c'},
                {w:'swimming pool',vi:'b\u1EC3 b\u01A1i',g:'c'},
                {w:'at the weekend',vi:'v\u00E0o cu\u1ED1i tu\u1EA7n',g:'c'},
                {w:'half past',vi:'r\u01B0\u1EE1i (gi\u1EDD)',g:'c'},
                {w:'try something new',vi:'th\u1EED \u0111i\u1EC1u g\u00EC m\u1EDBi',g:'c'},
                {w:'car park',vi:'b\u00E3i \u0111\u1ED7 xe',g:'c'},
                {w:'kitchen table',vi:'b\u00E0n b\u1EBFp',g:'c'},
                {w:'get off',vi:'xu\u1ED1ng xe',g:'c'},
                {w:'in the sale',vi:'\u0111ang gi\u1EA3m gi\u00E1',g:'c'},
                {w:'get up',vi:'d\u1EADy, ra kh\u1ECFi gi\u01B0\u1EDDng',g:'c'},
                {w:'have a barbecue',vi:'t\u1ED5 ch\u1EE9c ti\u1EC7c n\u01B0\u1EDBng',g:'c'},
                {w:'a good day',vi:'m\u1ED9t ng\u00E0y t\u1ED1t l\u00E0nh',g:'c'},
                {w:'go home',vi:'v\u1EC1 nh\u00E0',g:'c'},
                {w:'long hair',vi:'t\u00F3c d\u00E0i',g:'c'},
                {w:'dark hair',vi:'t\u00F3c s\u1EABm m\u00E0u',g:'c'},
                {w:'get home',vi:'v\u1EC1 \u0111\u1EBFn nh\u00E0',g:'c'},
                {w:'be late',vi:'b\u1ECB mu\u1ED9n',g:'c'},
                {w:'favourite subject',vi:'m\u00F4n h\u1ECDc y\u00EAu th\u00EDch',g:'c'},
                {w:'best friend',vi:'b\u1EA1n th\u00E2n nh\u1EA5t',g:'c'}
            ]
        }
    },
    'a2key-listening-p2': {
        name: 'Listening Part 2: Useful Phrases', icon: 'fa-bullhorn',
        levels: {
            'a2-key': [
                {w:'don\'t need to',vi:'kh\u00F4ng c\u1EA7n ph\u1EA3i',g:'t'},
                {w:'you won\'t',vi:'b\u1EA1n s\u1EBD kh\u00F4ng',g:'t'},
                {w:'there\'s no',vi:'kh\u00F4ng c\u00F3',g:'t'},
                {w:'don\'t have to',vi:'kh\u00F4ng b\u1EAFt bu\u1ED9c ph\u1EA3i',g:'t'},
                {w:'so don\'t',vi:'v\u00EC v\u1EADy \u0111\u1EEBng',g:'t'},
                {w:'you can\'t',vi:'b\u1EA1n kh\u00F4ng th\u1EC3',g:'t'},
                {w:'last year',vi:'n\u0103m ngo\u00E1i',g:'t'},
                {w:'we usually',vi:'ch\u00FAng t\u00F4i th\u01B0\u1EDDng',g:'t'},
                {w:'there\'s no need',vi:'kh\u00F4ng c\u1EA7n thi\u1EBFt',g:'t'},
                {w:'please don\'t',vi:'xin \u0111\u1EEBng',g:'t'},
                {w:'don\'t bring',vi:'\u0111\u1EEBng mang theo',g:'t'},
                {w:'it might be',vi:'c\u00F3 th\u1EC3 l\u00E0',g:'t'},
                {w:'there\'s another',vi:'c\u00F2n m\u1ED9t c\u00E1i kh\u00E1c',g:'t'},
                {w:'last homework',vi:'b\u00E0i t\u1EADp v\u1EC1 nh\u00E0 l\u1EA7n tr\u01B0\u1EDBc',g:'t'},
                {w:'usual price',vi:'gi\u00E1 th\u00F4ng th\u01B0\u1EDDng',g:'t'},
                {w:'we said before',vi:'ch\u00FAng t\u00F4i \u0111\u00E3 n\u00F3i tr\u01B0\u1EDBc \u0111\u00E2y',g:'t'},
                {w:'this is wrong',vi:'\u0111i\u1EC1u n\u00E0y sai',g:'t'},
                {w:'longer than usual',vi:'l\u00E2u h\u01A1n th\u01B0\u1EDDng l\u1EC7',g:'t'},
                {w:'less useful',vi:'\u00EDt h\u1EEFu \u00EDch h\u01A1n',g:'t'},
                {w:'too many',vi:'qu\u00E1 nhi\u1EC1u (\u0111\u1EBFm \u0111\u01B0\u1EE3c)',g:'t'},
                {w:'too few',vi:'qu\u00E1 \u00EDt (\u0111\u1EBFm \u0111\u01B0\u1EE3c)',g:'t'},
                {w:'the last one',vi:'c\u00E1i cu\u1ED1i c\u00F9ng; l\u1EA7n tr\u01B0\u1EDBc',g:'t'},
                {w:'was even more',vi:'th\u1EADm ch\u00ED c\u00F2n... h\u01A1n',g:'t'},
                {w:'a few people',vi:'m\u1ED9t v\u00E0i ng\u01B0\u1EDDi',g:'t'},
                {w:'even more popular',vi:'th\u1EADm ch\u00ED c\u00F2n ph\u1ED5 bi\u1EBFn h\u01A1n',g:'t'},
                {w:'only want',vi:'ch\u1EC9 mu\u1ED1n',g:'t'},
                {w:'all other members',vi:'t\u1EA5t c\u1EA3 c\u00E1c th\u00E0nh vi\u00EAn kh\u00E1c',g:'t'},
                {w:'won\'t be able',vi:'s\u1EBD kh\u00F4ng th\u1EC3',g:'t'},
                {w:'than our last',vi:'so v\u1EDBi l\u1EA7n tr\u01B0\u1EDBc c\u1EE7a ch\u00FAng t\u00F4i',g:'t'},
                {w:'not just',vi:'kh\u00F4ng ch\u1EC9',g:'t'},
                {w:'you\'ll need',vi:'b\u1EA1n s\u1EBD c\u1EA7n',g:'s'},
                {w:'I\'ll spell that',vi:'t\u00F4i s\u1EBD \u0111\u00E1nh v\u1EA7n t\u1EEB \u0111\u00F3',g:'s'},
                {w:'that\'s spelled',vi:'t\u1EEB \u0111\u00F3 \u0111\u01B0\u1EE3c \u0111\u00E1nh v\u1EA7n l\u00E0',g:'s'},
                {w:'you need to',vi:'b\u1EA1n c\u1EA7n ph\u1EA3i',g:'s'},
                {w:'it\'s going to',vi:'n\u00F3 s\u1EAFp, n\u00F3 s\u1EBD',g:'s'},
                {w:'it\'s called',vi:'n\u00F3 \u0111\u01B0\u1EE3c g\u1ECDi l\u00E0',g:'s'},
                {w:'his name\'s',vi:'t\u00EAn anh \u1EA5y l\u00E0',g:'s'},
                {w:'bring your',vi:'h\u00E3y mang... c\u1EE7a b\u1EA1n',g:'s'},
                {w:'this time',vi:'l\u1EA7n n\u00E0y',g:'s'},
                {w:'a good idea',vi:'m\u1ED9t \u00FD hay',g:'s'},
                {w:'you\'ll be able',vi:'b\u1EA1n s\u1EBD c\u00F3 th\u1EC3',g:'s'},
                {w:'please bring',vi:'h\u00E3y mang theo',g:'s'},
                {w:'one more thing',vi:'c\u00F2n m\u1ED9t \u0111i\u1EC1u n\u1EEFa',g:'s'},
                {w:'phone number',vi:'s\u1ED1 \u0111i\u1EC7n tho\u1EA1i',g:'s'},
                {w:'I\'d like you',vi:'t\u00F4i mu\u1ED1n b\u1EA1n',g:'s'},
                {w:'write that down',vi:'h\u00E3y ghi l\u1EA1i \u0111i\u1EC1u \u0111\u00F3',g:'s'},
                {w:'but now',vi:'nh\u01B0ng b\u00E2y gi\u1EDD',g:'s'},
                {w:'I\'ll give you',vi:'t\u00F4i s\u1EBD \u0111\u01B0a cho b\u1EA1n',g:'s'},
                {w:'you have to',vi:'b\u1EA1n ph\u1EA3i',g:'s'},
                {w:'you must',vi:'b\u1EA1n b\u1EAFt bu\u1ED9c ph\u1EA3i',g:'s'},
                {w:'the winner',vi:'ng\u01B0\u1EDDi chi\u1EBFn th\u1EAFng',g:'s'},
                {w:'get a discount',vi:'\u0111\u01B0\u1EE3c gi\u1EA3m gi\u00E1',g:'s'},
                {w:'we\'ll leave',vi:'ch\u00FAng ta s\u1EBD kh\u1EDFi h\u00E0nh',g:'s'},
                {w:'it starts at',vi:'b\u1EAFt \u0111\u1EA7u l\u00FAc',g:'s'},
                {w:'will cost',vi:'s\u1EBD c\u00F3 gi\u00E1',g:'s'},
                {w:'remember to',vi:'nh\u1EDB ph\u1EA3i',g:'s'},
                {w:'website called',vi:'trang web t\u00EAn l\u00E0',g:'s'},
                {w:'no later than',vi:'kh\u00F4ng mu\u1ED9n h\u01A1n',g:'s'},
                {w:'at the latest',vi:'mu\u1ED9n nh\u1EA5t l\u00E0',g:'s'},
                {w:'find out more',vi:'t\u00ECm hi\u1EC3u th\u00EAm',g:'s'},
                {w:'information about',vi:'th\u00F4ng tin v\u1EC1',g:'c'},
                {w:'any questions',vi:'c\u00F3 c\u00E2u h\u1ECFi n\u00E0o kh\u00F4ng',g:'c'},
                {w:'on our website',vi:'tr\u00EAn trang web c\u1EE7a ch\u00FAng t\u00F4i',g:'c'},
                {w:'quarter to',vi:'k\u00E9m m\u01B0\u1EDDi l\u0103m (gi\u1EDD)',g:'c'},
                {w:'at school',vi:'\u1EDF tr\u01B0\u1EDDng',g:'c'},
                {w:'arrive at',vi:'\u0111\u1EBFn (n\u01A1i n\u00E0o)',g:'c'},
                {w:'quarter past',vi:'h\u01A1n m\u01B0\u1EDDi l\u0103m ph\u00FAt (gi\u1EDD)',g:'c'},
                {w:'take part',vi:'tham gia',g:'c'},
                {w:'interested in',vi:'quan t\u00E2m \u0111\u1EBFn',g:'c'},
                {w:'before we go',vi:'tr\u01B0\u1EDBc khi ch\u00FAng ta \u0111i',g:'c'},
                {w:'be open',vi:'m\u1EDF c\u1EEDa',g:'c'},
                {w:'see you soon',vi:'h\u1EB9n s\u1EDBm g\u1EB7p l\u1EA1i',g:'c'},
                {w:'opposite the',vi:'\u0111\u1ED1i di\u1EC7n',g:'c'},
                {w:'for more information',vi:'\u0111\u1EC3 bi\u1EBFt th\u00EAm th\u00F4ng tin',g:'c'},
                {w:'enter the competition',vi:'tham gia cu\u1ED9c thi',g:'c'},
                {w:'tour guide',vi:'h\u01B0\u1EDBng d\u1EABn vi\u00EAn du l\u1ECBch',g:'c'},
                {w:'gift shop',vi:'c\u1EEDa h\u00E0ng qu\u00E0 l\u01B0u ni\u1EC7m',g:'c'},
                {w:'special offer',vi:'\u01B0u \u0111\u00E3i \u0111\u1EB7c bi\u1EC7t',g:'c'},
                {w:'book tickets',vi:'\u0111\u1EB7t v\u00E9',g:'c'},
                {w:'per person',vi:'m\u1ED7i ng\u01B0\u1EDDi',g:'c'},
                {w:'mobile number',vi:'s\u1ED1 di \u0111\u1ED9ng',g:'c'},
                {w:'front desk',vi:'qu\u1EA7y l\u1EC5 t\u00E2n',g:'c'},
                {w:'information desk',vi:'qu\u1EA7y th\u00F4ng tin',g:'c'},
                {w:'at the entrance',vi:'\u1EDF l\u1ED1i v\u00E0o',g:'c'},
                {w:'wear a coat',vi:'m\u1EB7c \u00E1o kho\u00E1c',g:'c'},
                {w:'comfortable clothes',vi:'qu\u1EA7n \u00E1o tho\u1EA3i m\u00E1i',g:'c'},
                {w:'project work',vi:'b\u00E0i l\u00E0m d\u1EF1 \u00E1n',g:'c'},
                {w:'dance competition',vi:'cu\u1ED9c thi nh\u1EA3y',g:'c'},
                {w:'music class',vi:'l\u1EDBp \u00E2m nh\u1EA1c',g:'c'},
                {w:'find out about',vi:'t\u00ECm hi\u1EC3u v\u1EC1',g:'c'},
                {w:'art competition',vi:'cu\u1ED9c thi m\u1EF9 thu\u1EADt',g:'c'},
                {w:'summer camp',vi:'tr\u1EA1i h\u00E8',g:'c'},
                {w:'keep warm',vi:'gi\u1EEF \u1EA5m',g:'c'},
                {w:'local college',vi:'tr\u01B0\u1EDDng cao \u0111\u1EB3ng \u0111\u1ECBa ph\u01B0\u01A1ng',g:'c'},
                {w:'animal park',vi:'c\u00F4ng vi\u00EAn \u0111\u1ED9ng v\u1EADt',g:'c'},
                {w:'sports day',vi:'ng\u00E0y h\u1ED9i th\u1EC3 thao',g:'c'},
                {w:'school library',vi:'th\u01B0 vi\u1EC7n tr\u01B0\u1EDDng',g:'c'},
                {w:'every ten minutes',vi:'c\u1EE9 m\u01B0\u1EDDi ph\u00FAt m\u1ED9t l\u1EA7n',g:'c'},
                {w:'stop for lunch',vi:'d\u1EEBng l\u1EA1i \u0103n tr\u01B0a',g:'c'},
                {w:'get ready',vi:'chu\u1EA9n b\u1ECB s\u1EB5n s\u00E0ng',g:'c'}
            ]
        }
    },
    'a2key-listening-p3': {
        name: 'Listening Part 3: Useful Phrases', icon: 'fa-comments',
        levels: {
            'a2-key': [
                {w:'I couldn\'t',vi:'t\u00F4i \u0111\u00E3 kh\u00F4ng th\u1EC3',g:'t'},
                {w:'I don\'t think',vi:'t\u00F4i kh\u00F4ng ngh\u0129 l\u00E0',g:'t'},
                {w:'haven\'t you',vi:'b\u1EA1n \u0111\u00E3... ch\u01B0a',g:'t'},
                {w:'not really',vi:'kh\u00F4ng h\u1EB3n',g:'t'},
                {w:'I thought the',vi:'t\u00F4i \u0111\u00E3 ngh\u0129 c\u00E1i',g:'t'},
                {w:'a bit dirty',vi:'h\u01A1i b\u1EA9n',g:'t'},
                {w:'didn\'t have enough',vi:'kh\u00F4ng c\u00F3 \u0111\u1EE7',g:'t'},
                {w:'too crowded',vi:'qu\u00E1 \u0111\u00F4ng',g:'t'},
                {w:'it\'s a pity',vi:'th\u1EADt \u0111\u00E1ng ti\u1EBFc',g:'t'},
                {w:'worried about',vi:'lo l\u1EAFng v\u1EC1',g:'t'},
                {w:'I suppose',vi:'t\u00F4i cho l\u00E0',g:'t'},
                {w:'isn\'t large enough',vi:'kh\u00F4ng \u0111\u1EE7 r\u1ED9ng',g:'t'},
                {w:'too expensive',vi:'qu\u00E1 \u0111\u1EAFt',g:'t'},
                {w:'a bit far',vi:'h\u01A1i xa',g:'t'},
                {w:'didn\'t have time',vi:'kh\u00F4ng c\u00F3 th\u1EDDi gian',g:'t'},
                {w:'wasn\'t as good',vi:'kh\u00F4ng t\u1ED1t b\u1EB1ng',g:'t'},
                {w:'but not everyone',vi:'nh\u01B0ng kh\u00F4ng ph\u1EA3i ai c\u0169ng',g:'t'},
                {w:'I already knew',vi:'t\u00F4i \u0111\u00E3 bi\u1EBFt r\u1ED3i',g:'t'},
                {w:'the last time',vi:'l\u1EA7n g\u1EA7n nh\u1EA5t',g:'t'},
                {w:'too far away',vi:'qu\u00E1 xa',g:'t'},
                {w:'not for me',vi:'kh\u00F4ng h\u1EE3p v\u1EDBi t\u00F4i',g:'t'},
                {w:'my least favourite',vi:'c\u00E1i t\u00F4i \u00EDt th\u00EDch nh\u1EA5t',g:'t'},
                {w:'it\'s not new',vi:'n\u00F3 kh\u00F4ng m\u1EDBi',g:'t'},
                {w:'in my old',vi:'\u1EDF... c\u0169 c\u1EE7a t\u00F4i',g:'t'},
                {w:'I didn\'t mind',vi:'t\u00F4i kh\u00F4ng th\u1EA5y phi\u1EC1n',g:'t'},
                {w:'you could have',vi:'l\u1EBD ra b\u1EA1n \u0111\u00E3 c\u00F3 th\u1EC3',g:'t'},
                {w:'less fun',vi:'k\u00E9m vui h\u01A1n',g:'t'},
                {w:'I was worried',vi:'t\u00F4i \u0111\u00E3 lo l\u1EAFng',g:'t'},
                {w:'not usually',vi:'th\u01B0\u1EDDng th\u00EC kh\u00F4ng',g:'t'},
                {w:'didn\'t know',vi:'\u0111\u00E3 kh\u00F4ng bi\u1EBFt',g:'t'},
                {w:'me too',vi:'t\u00F4i c\u0169ng v\u1EADy',g:'s'},
                {w:'because I',vi:'b\u1EDFi v\u00EC t\u00F4i',g:'s'},
                {w:'I\'m glad',vi:'t\u00F4i r\u1EA5t vui',g:'s'},
                {w:'like best',vi:'th\u00EDch nh\u1EA5t',g:'s'},
                {w:'I\'d like to',vi:'t\u00F4i mu\u1ED1n',g:'s'},
                {w:'because it\'s',vi:'b\u1EDFi v\u00EC n\u00F3',g:'s'},
                {w:'but it was',vi:'nh\u01B0ng n\u00F3 \u0111\u00E3',g:'s'},
                {w:'it\'ll be',vi:'n\u00F3 s\u1EBD',g:'s'},
                {w:'well, I',vi:'\u00E0, t\u00F4i',g:'s'},
                {w:'I loved',vi:'t\u00F4i r\u1EA5t th\u00EDch',g:'s'},
                {w:'the best',vi:'t\u1ED1t nh\u1EA5t',g:'s'},
                {w:'that\'s true',vi:'\u0111\u00FAng v\u1EADy',g:'s'},
                {w:'I\'d really like',vi:'t\u00F4i th\u1EF1c s\u1EF1 mu\u1ED1n',g:'s'},
                {w:'so I just',vi:'n\u00EAn t\u00F4i ch\u1EC9',g:'s'},
                {w:'but my favourite',vi:'nh\u01B0ng c\u00E1i t\u00F4i th\u00EDch nh\u1EA5t',g:'s'},
                {w:'I\'ve chosen',vi:'t\u00F4i \u0111\u00E3 ch\u1ECDn',g:'s'},
                {w:'the best thing',vi:'\u0111i\u1EC1u tuy\u1EC7t nh\u1EA5t',g:'s'},
                {w:'I enjoy most',vi:'t\u00F4i th\u00EDch nh\u1EA5t',g:'s'},
                {w:'it\'s actually',vi:'th\u1EADt ra n\u00F3',g:'s'},
                {w:'especially when',vi:'\u0111\u1EB7c bi\u1EC7t l\u00E0 khi',g:'s'},
                {w:'I prefer',vi:'t\u00F4i th\u00EDch... h\u01A1n',g:'s'},
                {w:'we\'ve got to',vi:'ch\u00FAng ta ph\u1EA3i',g:'s'},
                {w:'but let\'s',vi:'nh\u01B0ng h\u00E3y',g:'s'},
                {w:'let\'s have',vi:'h\u00E3y c\u00F9ng c\u00F3',g:'s'},
                {w:'I must remember',vi:'t\u00F4i ph\u1EA3i nh\u1EDB',g:'s'},
                {w:'in fact',vi:'th\u1EF1c ra',g:'s'},
                {w:'the only thing',vi:'\u0111i\u1EC1u duy nh\u1EA5t',g:'s'},
                {w:'at the most',vi:'nhi\u1EC1u nh\u1EA5t l\u00E0',g:'s'},
                {w:'exactly',vi:'ch\u00EDnh x\u00E1c',g:'s'},
                {w:'we all chose',vi:'t\u1EA5t c\u1EA3 ch\u00FAng t\u00F4i \u0111\u00E3 ch\u1ECDn',g:'s'},
                {w:'next week',vi:'tu\u1EA7n sau',g:'c'},
                {w:'find out',vi:'t\u00ECm hi\u1EC3u, ph\u00E1t hi\u1EC7n ra',g:'c'},
                {w:'shopping centre',vi:'trung t\u00E2m mua s\u1EAFm',g:'c'},
                {w:'last week',vi:'tu\u1EA7n tr\u01B0\u1EDBc',g:'c'},
                {w:'get there',vi:'\u0111\u1EBFn \u0111\u00F3',g:'c'},
                {w:'live next door',vi:'s\u1ED1ng \u1EDF nh\u00E0 b\u00EAn c\u1EA1nh',g:'c'},
                {w:'the weather',vi:'th\u1EDDi ti\u1EBFt',g:'c'},
                {w:'every day',vi:'m\u1ED7i ng\u00E0y',g:'c'},
                {w:'look good',vi:'tr\u00F4ng \u0111\u1EB9p',g:'c'},
                {w:'school trip',vi:'chuy\u1EBFn \u0111i c\u1EE7a tr\u01B0\u1EDDng',g:'c'},
                {w:'science museum',vi:'b\u1EA3o t\u00E0ng khoa h\u1ECDc',g:'c'},
                {w:'tell everyone',vi:'k\u1EC3 cho m\u1ECDi ng\u01B0\u1EDDi',g:'c'},
                {w:'a long way',vi:'m\u1ED9t qu\u00E3ng \u0111\u01B0\u1EDDng d\u00E0i',g:'c'},
                {w:'computer game',vi:'tr\u00F2 ch\u01A1i m\u00E1y t\u00EDnh',g:'c'},
                {w:'across the road',vi:'b\u00EAn kia \u0111\u01B0\u1EDDng',g:'c'},
                {w:'the same size',vi:'c\u00F9ng c\u1EE1',g:'c'},
                {w:'loud music',vi:'nh\u1EA1c to',g:'c'},
                {w:'have fun',vi:'vui v\u1EBB',g:'c'},
                {w:'once a week',vi:'m\u1ED9t l\u1EA7n m\u1ED7i tu\u1EA7n',g:'c'},
                {w:'make mistakes',vi:'m\u1EAFc l\u1ED7i',g:'c'},
                {w:'save money',vi:'ti\u1EBFt ki\u1EC7m ti\u1EC1n',g:'c'},
                {w:'credit card',vi:'th\u1EBB t\u00EDn d\u1EE5ng',g:'c'},
                {w:'book a table',vi:'\u0111\u1EB7t b\u00E0n',g:'c'},
                {w:'dance class',vi:'l\u1EDBp h\u1ECDc nh\u1EA3y',g:'c'},
                {w:'spend time',vi:'d\u00E0nh th\u1EDDi gian',g:'c'},
                {w:'good exercise',vi:'b\u00E0i t\u1EADp t\u1ED1t cho s\u1EE9c kh\u1ECFe',g:'c'},
                {w:'have a party',vi:'t\u1ED5 ch\u1EE9c ti\u1EC7c',g:'c'},
                {w:'play the guitar',vi:'ch\u01A1i \u0111\u00E0n ghi-ta',g:'c'},
                {w:'tennis match',vi:'tr\u1EADn qu\u1EA7n v\u1EE3t',g:'c'},
                {w:'be ready',vi:'s\u1EB5n s\u00E0ng',g:'c'},
                {w:'swimming competition',vi:'cu\u1ED9c thi b\u01A1i',g:'c'},
                {w:'new building',vi:'t\u00F2a nh\u00E0 m\u1EDBi',g:'c'},
                {w:'have enough time',vi:'c\u00F3 \u0111\u1EE7 th\u1EDDi gian',g:'c'},
                {w:'clean and tidy',vi:'s\u1EA1ch s\u1EBD v\u00E0 g\u1ECDn g\u00E0ng',g:'c'},
                {w:'feel sick',vi:'c\u1EA3m th\u1EA5y bu\u1ED3n n\u00F4n, \u1ED1m',g:'c'},
                {w:'history teacher',vi:'gi\u00E1o vi\u00EAn l\u1ECBch s\u1EED',g:'c'},
                {w:'walk to work',vi:'\u0111i b\u1ED9 \u0111i l\u00E0m',g:'c'},
                {w:'arrive late',vi:'\u0111\u1EBFn mu\u1ED9n',g:'c'},
                {w:'chess club',vi:'c\u00E2u l\u1EA1c b\u1ED9 c\u1EDD vua',g:'c'},
                {w:'a few times',vi:'v\u00E0i l\u1EA7n',g:'c'}
            ]
        }
    },
    'a2key-listening-p4': {
        name: 'Listening Part 4: Useful Phrases', icon: 'fa-microphone',
        levels: {
            'a2-key': [
                {w:'it wasn\'t',vi:'n\u00F3 \u0111\u00E3 kh\u00F4ng ph\u1EA3i',g:'t'},
                {w:'I can\'t',vi:'t\u00F4i kh\u00F4ng th\u1EC3',g:'t'},
                {w:'or something',vi:'hay g\u00EC \u0111\u00F3',g:'t'},
                {w:'too much',vi:'qu\u00E1 nhi\u1EC1u (kh\u00F4ng \u0111\u1EBFm \u0111\u01B0\u1EE3c)',g:'t'},
                {w:'was going to',vi:'\u0111\u00E3 \u0111\u1ECBnh',g:'t'},
                {w:'I wasn\'t',vi:'t\u00F4i \u0111\u00E3 kh\u00F4ng',g:'t'},
                {w:'I started',vi:'t\u00F4i \u0111\u00E3 b\u1EAFt \u0111\u1EA7u',g:'t'},
                {w:'too late',vi:'qu\u00E1 mu\u1ED9n',g:'t'},
                {w:'I\'d rather',vi:'t\u00F4i th\u00E0... h\u01A1n',g:'t'},
                {w:'not bad',vi:'kh\u00F4ng t\u1EC7',g:'t'},
                {w:'I didn\'t like',vi:'t\u00F4i \u0111\u00E3 kh\u00F4ng th\u00EDch',g:'t'},
                {w:'a bit too',vi:'h\u01A1i qu\u00E1',g:'t'},
                {w:'was OK',vi:'c\u0169ng \u0111\u01B0\u1EE3c',g:'t'},
                {w:'never mind',vi:'kh\u00F4ng sao \u0111\u00E2u',g:'t'},
                {w:'can\'t remember',vi:'kh\u00F4ng nh\u1EDB',g:'t'},
                {w:'not yet',vi:'ch\u01B0a',g:'t'},
                {w:'wasn\'t sure about',vi:'kh\u00F4ng ch\u1EAFc v\u1EC1',g:'t'},
                {w:'not sure yet',vi:'v\u1EABn ch\u01B0a ch\u1EAFc',g:'t'},
                {w:'didn\'t work',vi:'kh\u00F4ng ho\u1EA1t \u0111\u1ED9ng; kh\u00F4ng hi\u1EC7u qu\u1EA3',g:'t'},
                {w:'not long ago',vi:'c\u00E1ch \u0111\u00E2y kh\u00F4ng l\u00E2u',g:'t'},
                {w:'no longer',vi:'kh\u00F4ng c\u00F2n n\u1EEFa',g:'t'},
                {w:'I hardly ever',vi:'t\u00F4i h\u1EA7u nh\u01B0 kh\u00F4ng bao gi\u1EDD',g:'t'},
                {w:'even though',vi:'m\u1EB7c d\u00F9',g:'t'},
                {w:'I tried',vi:'t\u00F4i \u0111\u00E3 th\u1EED',g:'t'},
                {w:'instead of coming',vi:'thay v\u00EC \u0111\u1EBFn',g:'t'},
                {w:'had different plans',vi:'c\u00F3 k\u1EBF ho\u1EA1ch kh\u00E1c',g:'t'},
                {w:'that didn\'t matter',vi:'\u0111i\u1EC1u \u0111\u00F3 kh\u00F4ng quan tr\u1ECDng',g:'t'},
                {w:'I didn\'t realise',vi:'t\u00F4i \u0111\u00E3 kh\u00F4ng nh\u1EADn ra',g:'t'},
                {w:'as usual',vi:'nh\u01B0 th\u01B0\u1EDDng l\u1EC7',g:'t'},
                {w:'I\'d forgotten',vi:'t\u00F4i \u0111\u00E3 qu\u00EAn m\u1EA5t',g:'t'},
                {w:'actually',vi:'th\u1EADt ra',g:'s'},
                {w:'I\'ve just',vi:'t\u00F4i v\u1EEBa m\u1EDBi',g:'s'},
                {w:'I\'ve got to',vi:'t\u00F4i ph\u1EA3i',g:'s'},
                {w:'unfortunately',vi:'th\u1EADt kh\u00F4ng may',g:'s'},
                {w:'so we\'ll',vi:'v\u1EADy ch\u00FAng ta s\u1EBD',g:'s'},
                {w:'the problem',vi:'v\u1EA5n \u0111\u1EC1 l\u00E0',g:'s'},
                {w:'that\'s why',vi:'\u0111\u00F3 l\u00E0 l\u00FD do',g:'s'},
                {w:'I realised',vi:'t\u00F4i \u0111\u00E3 nh\u1EADn ra',g:'s'},
                {w:'because of',vi:'b\u1EDFi v\u00EC, do',g:'s'},
                {w:'but the most',vi:'nh\u01B0ng... nh\u1EA5t',g:'s'},
                {w:'let\'s ask',vi:'h\u00E3y h\u1ECFi',g:'s'},
                {w:'I found out',vi:'t\u00F4i \u0111\u00E3 ph\u00E1t hi\u1EC7n ra',g:'s'},
                {w:'I\'m really sorry',vi:'t\u00F4i th\u1EF1c s\u1EF1 xin l\u1ED7i',g:'s'},
                {w:'I agree',vi:'t\u00F4i \u0111\u1ED3ng \u00FD',g:'s'},
                {w:'you should',vi:'b\u1EA1n n\u00EAn',g:'s'},
                {w:'don\'t miss',vi:'\u0111\u1EEBng b\u1ECF l\u1EE1',g:'s'},
                {w:'yes, that was',vi:'v\u00E2ng, \u0111\u00F3 l\u00E0',g:'s'},
                {w:'so I got',vi:'v\u00EC v\u1EADy t\u00F4i \u0111\u00E3 l\u1EA5y',g:'s'},
                {w:'so I decided',vi:'v\u00EC v\u1EADy t\u00F4i \u0111\u00E3 quy\u1EBFt \u0111\u1ECBnh',g:'s'},
                {w:'in the end',vi:'cu\u1ED1i c\u00F9ng',g:'s'},
                {w:'however',vi:'tuy nhi\u00EAn',g:'s'},
                {w:'luckily',vi:'may m\u1EAFn l\u00E0',g:'s'},
                {w:'I\'m afraid',vi:'t\u00F4i e l\u00E0',g:'s'},
                {w:'that\'s because',vi:'\u0111\u00F3 l\u00E0 v\u00EC',g:'s'},
                {w:'the best bit',vi:'ph\u1EA7n hay nh\u1EA5t',g:'s'},
                {w:'what helped me',vi:'\u0111i\u1EC1u \u0111\u00E3 gi\u00FAp t\u00F4i',g:'s'},
                {w:'what you need',vi:'th\u1EE9 b\u1EA1n c\u1EA7n',g:'s'},
                {w:'could you tell',vi:'b\u1EA1n c\u00F3 th\u1EC3 cho bi\u1EBFt',g:'s'},
                {w:'it was fun',vi:'th\u1EADt vui',g:'s'},
                {w:'it\'s better to',vi:'t\u1ED1t h\u01A1n l\u00E0 n\u00EAn',g:'s'},
                {w:'after school',vi:'sau gi\u1EDD h\u1ECDc',g:'c'},
                {w:'how was your',vi:'... c\u1EE7a b\u1EA1n th\u1EBF n\u00E0o',g:'c'},
                {w:'at the moment',vi:'hi\u1EC7n t\u1EA1i, l\u00FAc n\u00E0y',g:'c'},
                {w:'this summer',vi:'m\u00F9a h\u00E8 n\u00E0y',g:'c'},
                {w:'look forward to',vi:'mong ch\u1EDD',g:'c'},
                {w:'on time',vi:'\u0111\u00FAng gi\u1EDD',g:'c'},
                {w:'get back',vi:'tr\u1EDF v\u1EC1',g:'c'},
                {w:'next door',vi:'nh\u00E0 b\u00EAn c\u1EA1nh',g:'c'},
                {w:'birthday present',vi:'qu\u00E0 sinh nh\u1EADt',g:'c'},
                {w:'go to bed',vi:'\u0111i ng\u1EE7',g:'c'},
                {w:'get better',vi:'kh\u1ECFe l\u1EA1i; ti\u1EBFn b\u1ED9',g:'c'},
                {w:'take a while',vi:'m\u1EA5t m\u1ED9t l\u00FAc',g:'c'},
                {w:'half price',vi:'n\u1EEDa gi\u00E1',g:'c'},
                {w:'fresh air',vi:'kh\u00F4ng kh\u00ED trong l\u00E0nh',g:'c'},
                {w:'on holiday',vi:'\u0111i ngh\u1EC9',g:'c'},
                {w:'move in',vi:'chuy\u1EC3n \u0111\u1EBFn \u1EDF',g:'c'},
                {w:'enough money',vi:'\u0111\u1EE7 ti\u1EC1n',g:'c'},
                {w:'come round',vi:'gh\u00E9 ch\u01A1i',g:'c'},
                {w:'look online',vi:'t\u00ECm tr\u00EAn m\u1EA1ng',g:'c'},
                {w:'wait for',vi:'ch\u1EDD \u0111\u1EE3i',g:'c'},
                {w:'hurt my leg',vi:'b\u1ECB \u0111au ch\u00E2n',g:'c'},
                {w:'feel well',vi:'c\u1EA3m th\u1EA5y kh\u1ECFe',g:'c'},
                {w:'do homework',vi:'l\u00E0m b\u00E0i t\u1EADp v\u1EC1 nh\u00E0',g:'c'},
                {w:'on the board',vi:'tr\u00EAn b\u1EA3ng',g:'c'},
                {w:'on my own',vi:'m\u1ED9t m\u00ECnh',g:'c'},
                {w:'save up',vi:'d\u00E0nh d\u1EE5m ti\u1EC1n',g:'c'},
                {w:'play well',vi:'ch\u01A1i t\u1ED1t',g:'c'},
                {w:'borrow my notes',vi:'m\u01B0\u1EE3n v\u1EDF ghi c\u1EE7a t\u00F4i',g:'c'},
                {w:'turn down',vi:'v\u1EB7n nh\u1ECF; t\u1EEB ch\u1ED1i',g:'c'},
                {w:'get a job',vi:'ki\u1EBFm \u0111\u01B0\u1EE3c vi\u1EC7c l\u00E0m',g:'c'},
                {w:'work in groups',vi:'l\u00E0m vi\u1EC7c nh\u00F3m',g:'c'},
                {w:'get a cold',vi:'b\u1ECB c\u1EA3m l\u1EA1nh',g:'c'},
                {w:'dentist\'s appointment',vi:'l\u1ECBch h\u1EB9n nha s\u0129',g:'c'},
                {w:'run out',vi:'h\u1EBFt, c\u1EA1n',g:'c'},
                {w:'spend money',vi:'ti\u00EAu ti\u1EC1n',g:'c'},
                {w:'weather forecast',vi:'d\u1EF1 b\u00E1o th\u1EDDi ti\u1EBFt',g:'c'},
                {w:'art museum',vi:'b\u1EA3o t\u00E0ng ngh\u1EC7 thu\u1EADt',g:'c'},
                {w:'go sightseeing',vi:'\u0111i tham quan',g:'c'},
                {w:'last weekend',vi:'cu\u1ED1i tu\u1EA7n tr\u01B0\u1EDBc',g:'c'},
                {w:'get married',vi:'k\u1EBFt h\u00F4n',g:'c'}
            ]
        }
    },
    'a2key-listening-p5': {
        name: 'Listening Part 5: Useful Phrases', icon: 'fa-people-arrows',
        levels: {
            'a2-key': [
                {w:'she wanted to',vi:'c\u00F4 \u1EA5y \u0111\u00E3 mu\u1ED1n',g:'t'},
                {w:'he wanted to',vi:'anh \u1EA5y \u0111\u00E3 mu\u1ED1n',g:'t'},
                {w:'she usually',vi:'c\u00F4 \u1EA5y th\u01B0\u1EDDng',g:'t'},
                {w:'doesn\'t have time',vi:'kh\u00F4ng c\u00F3 th\u1EDDi gian',g:'t'},
                {w:'did last year',vi:'\u0111\u00E3 l\u00E0m n\u0103m ngo\u00E1i',g:'t'},
                {w:'wanted to bring',vi:'\u0111\u00E3 mu\u1ED1n mang theo',g:'t'},
                {w:'too small',vi:'qu\u00E1 nh\u1ECF',g:'t'},
                {w:'when she\'s not',vi:'khi c\u00F4 \u1EA5y kh\u00F4ng',g:'t'},
                {w:'not any more',vi:'kh\u00F4ng c\u00F2n n\u1EEFa',g:'t'},
                {w:'not these days',vi:'d\u1EA1o n\u00E0y th\u00EC kh\u00F4ng',g:'t'},
                {w:'not now',vi:'kh\u00F4ng ph\u1EA3i b\u00E2y gi\u1EDD',g:'t'},
                {w:'but he prefers',vi:'nh\u01B0ng anh \u1EA5y th\u00EDch... h\u01A1n',g:'t'},
                {w:'doesn\'t he usually',vi:'ch\u1EB3ng ph\u1EA3i anh \u1EA5y th\u01B0\u1EDDng',g:'t'},
                {w:'last year he',vi:'n\u0103m ngo\u00E1i anh \u1EA5y',g:'t'},
                {w:'wants to learn',vi:'mu\u1ED1n h\u1ECDc',g:'t'},
                {w:'doesn\'t have much',vi:'kh\u00F4ng c\u00F3 nhi\u1EC1u',g:'t'},
                {w:'there weren\'t any',vi:'\u0111\u00E3 kh\u00F4ng c\u00F3 c\u00E1i n\u00E0o',g:'t'},
                {w:'too many people',vi:'qu\u00E1 nhi\u1EC1u ng\u01B0\u1EDDi',g:'t'},
                {w:'the team is',vi:'\u0111\u1ED9i th\u00EC',g:'t'},
                {w:'is she still',vi:'c\u00F4 \u1EA5y v\u1EABn c\u00F2n... ch\u1EE9',g:'t'},
                {w:'already forgotten about',vi:'\u0111\u00E3 qu\u00EAn m\u1EA5t',g:'t'},
                {w:'too heavy',vi:'qu\u00E1 n\u1EB7ng',g:'t'},
                {w:'wanted him to',vi:'\u0111\u00E3 mu\u1ED1n anh \u1EA5y',g:'t'},
                {w:'almost the same',vi:'g\u1EA7n gi\u1ED1ng nhau',g:'t'},
                {w:'at first',vi:'l\u00FAc \u0111\u1EA7u',g:'t'},
                {w:'it sounds boring',vi:'nghe c\u00F3 v\u1EBB ch\u00E1n',g:'t'},
                {w:'there isn\'t enough',vi:'kh\u00F4ng c\u00F3 \u0111\u1EE7',g:'t'},
                {w:'that\'s no good',vi:'th\u1EBF th\u00EC kh\u00F4ng \u0111\u01B0\u1EE3c',g:'t'},
                {w:'not cheap',vi:'kh\u00F4ng r\u1EBB',g:'t'},
                {w:'didn\'t want to',vi:'\u0111\u00E3 kh\u00F4ng mu\u1ED1n',g:'t'},
                {w:'and what about',vi:'c\u00F2n... th\u00EC sao',g:'s'},
                {w:'good at',vi:'gi\u1ECFi v\u1EC1',g:'s'},
                {w:'so he\'s',vi:'v\u00EC v\u1EADy anh \u1EA5y',g:'s'},
                {w:'he\'s always',vi:'anh \u1EA5y lu\u00F4n lu\u00F4n',g:'s'},
                {w:'he\'s got',vi:'anh \u1EA5y c\u00F3',g:'s'},
                {w:'of course',vi:'t\u1EA5t nhi\u00EAn',g:'s'},
                {w:'decided to',vi:'\u0111\u00E3 quy\u1EBFt \u0111\u1ECBnh',g:'s'},
                {w:'so I\'m',vi:'v\u00EC v\u1EADy t\u00F4i',g:'s'},
                {w:'so he can',vi:'\u0111\u1EC3 anh \u1EA5y c\u00F3 th\u1EC3',g:'s'},
                {w:'but this time',vi:'nh\u01B0ng l\u1EA7n n\u00E0y',g:'s'},
                {w:'he loves',vi:'anh \u1EA5y r\u1EA5t th\u00EDch',g:'s'},
                {w:'she loves',vi:'c\u00F4 \u1EA5y r\u1EA5t th\u00EDch',g:'s'},
                {w:'she got me',vi:'c\u00F4 \u1EA5y \u0111\u00E3 mua cho t\u00F4i',g:'s'},
                {w:'she\'d like to',vi:'c\u00F4 \u1EA5y mu\u1ED1n',g:'s'},
                {w:'wants to be',vi:'mu\u1ED1n tr\u1EDF th\u00E0nh',g:'s'},
                {w:'going to be',vi:'s\u1EBD l\u00E0',g:'s'},
                {w:'that\'ll be',vi:'\u0111\u00F3 s\u1EBD l\u00E0',g:'s'},
                {w:'something to put',vi:'th\u1EE9 g\u00EC \u0111\u00F3 \u0111\u1EC3 \u0111\u1EB7t, \u0111\u1EC3 \u0111\u1EF1ng',g:'s'},
                {w:'but I think',vi:'nh\u01B0ng t\u00F4i ngh\u0129',g:'s'},
                {w:'now she\'s',vi:'b\u00E2y gi\u1EDD c\u00F4 \u1EA5y',g:'s'},
                {w:'these days',vi:'d\u1EA1o n\u00E0y',g:'s'},
                {w:'he\'s bringing',vi:'anh \u1EA5y s\u1EBD mang',g:'s'},
                {w:'he hopes to',vi:'anh \u1EA5y hy v\u1ECDng',g:'s'},
                {w:'she really wants',vi:'c\u00F4 \u1EA5y th\u1EF1c s\u1EF1 mu\u1ED1n',g:'s'},
                {w:'I\'ve decided to',vi:'t\u00F4i \u0111\u00E3 quy\u1EBFt \u0111\u1ECBnh',g:'s'},
                {w:'perfect for',vi:'ho\u00E0n h\u1EA3o cho',g:'s'},
                {w:'gave me this',vi:'\u0111\u00E3 t\u1EB7ng t\u00F4i c\u00E1i n\u00E0y',g:'s'},
                {w:'she\'s started',vi:'c\u00F4 \u1EA5y \u0111\u00E3 b\u1EAFt \u0111\u1EA7u',g:'s'},
                {w:'we need something',vi:'ch\u00FAng ta c\u1EA7n th\u1EE9 g\u00EC \u0111\u00F3',g:'s'},
                {w:'I also got',vi:'t\u00F4i c\u0169ng \u0111\u00E3 mua',g:'s'},
                {w:'living room',vi:'ph\u00F2ng kh\u00E1ch',g:'c'},
                {w:'dining room',vi:'ph\u00F2ng \u0103n',g:'c'},
                {w:'like doing',vi:'th\u00EDch l\u00E0m',g:'c'},
                {w:'different sports',vi:'c\u00E1c m\u00F4n th\u1EC3 thao kh\u00E1c nhau',g:'c'},
                {w:'school play',vi:'v\u1EDF k\u1ECBch c\u1EE7a tr\u01B0\u1EDDng',g:'c'},
                {w:'basketball team',vi:'\u0111\u1ED9i b\u00F3ng r\u1ED5',g:'c'},
                {w:'hockey team',vi:'\u0111\u1ED9i kh\u00FAc c\u00F4n c\u1EA7u',g:'c'},
                {w:'football team',vi:'\u0111\u1ED9i b\u00F3ng \u0111\u00E1',g:'c'},
                {w:'help his dad',vi:'gi\u00FAp b\u1ED1 anh \u1EA5y',g:'c'},
                {w:'play volleyball',vi:'ch\u01A1i b\u00F3ng chuy\u1EC1n',g:'c'},
                {w:'play golf',vi:'ch\u01A1i g\u00F4n',g:'c'},
                {w:'history project',vi:'d\u1EF1 \u00E1n m\u00F4n l\u1ECBch s\u1EED',g:'c'},
                {w:'enough space',vi:'\u0111\u1EE7 ch\u1ED7',g:'c'},
                {w:'hear the traffic',vi:'nghe ti\u1EBFng xe c\u1ED9',g:'c'},
                {w:'horror film',vi:'phim kinh d\u1ECB',g:'c'},
                {w:'school books',vi:'s\u00E1ch v\u1EDF \u0111i h\u1ECDc',g:'c'},
                {w:'in the pool',vi:'trong b\u1EC3 b\u01A1i',g:'c'},
                {w:'sports club',vi:'c\u00E2u l\u1EA1c b\u1ED9 th\u1EC3 thao',g:'c'},
                {w:'play the piano',vi:'ch\u01A1i \u0111\u00E0n piano',g:'c'},
                {w:'rock band',vi:'ban nh\u1EA1c rock',g:'c'},
                {w:'jazz concert',vi:'bu\u1ED5i h\u00F2a nh\u1EA1c jazz',g:'c'},
                {w:'take pictures',vi:'ch\u1EE5p \u1EA3nh',g:'c'},
                {w:'write articles',vi:'vi\u1EBFt b\u00E0i b\u00E1o',g:'c'},
                {w:'board game',vi:'tr\u00F2 ch\u01A1i c\u1EDD b\u00E0n',g:'c'},
                {w:'art equipment',vi:'d\u1EE5ng c\u1EE5 v\u1EBD',g:'c'},
                {w:'sell tickets',vi:'b\u00E1n v\u00E9',g:'c'},
                {w:'work in theatres',vi:'l\u00E0m vi\u1EC7c \u1EDF nh\u00E0 h\u00E1t',g:'c'},
                {w:'be a doctor',vi:'l\u00E0m b\u00E1c s\u0129',g:'c'},
                {w:'repair cars',vi:'s\u1EEDa \u00F4 t\u00F4',g:'c'},
                {w:'take care of',vi:'ch\u0103m s\u00F3c',g:'c'},
                {w:'on the wall',vi:'tr\u00EAn t\u01B0\u1EDDng',g:'c'},
                {w:'on the shelf',vi:'tr\u00EAn gi\u00E1',g:'c'},
                {w:'go cycling',vi:'\u0111i \u0111\u1EA1p xe',g:'c'},
                {w:'go fishing',vi:'\u0111i c\u00E2u c\u00E1',g:'c'},
                {w:'new hobby',vi:'s\u1EDF th\u00EDch m\u1EDBi',g:'c'},
                {w:'look after',vi:'tr\u00F4ng nom, ch\u0103m s\u00F3c',g:'c'},
                {w:'special prices',vi:'gi\u00E1 \u01B0u \u0111\u00E3i',g:'c'},
                {w:'lots of space',vi:'nhi\u1EC1u ch\u1ED7 tr\u1ED1ng',g:'c'},
                {w:'good runner',vi:'ng\u01B0\u1EDDi ch\u1EA1y gi\u1ECFi',g:'c'},
                {w:'tidy up',vi:'d\u1ECDn d\u1EB9p',g:'c'}
            ]
        }
    }
};

var ACTIVITIES = [
    { id:'quiz', name:'Quiz', icon:'fa-circle-question', description:'Ch\u1ECDn \u0111\u00E1p \u00E1n \u0111\u00FAng' },
    { id:'matching', name:'Matching Up', icon:'fa-link', description:'N\u1ED1i t\u1EEB v\u1EDBi h\u00ECnh' },
    { id:'anagram', name:'Anagram', icon:'fa-shuffle', description:'S\u1EAFp x\u1EBFp ch\u1EEF c\u00E1i' },
    { id:'type-answer', name:'Type the Answer', icon:'fa-keyboard', description:'G\u00F5 t\u1EEB \u0111\u00FAng' },
    { id:'open-box', name:'Open the Box', icon:'fa-box-open', description:'Ch\u01A1i theo \u0111\u1ED9i' },
    { id:'true-false', name:'True / False', icon:'fa-check-double', description:'\u0110\u00FAng hay Sai?' },
    { id:'flashcard', name:'Flash Card', icon:'fa-clone', description:'L\u1EADt th\u1EBB h\u1ECDc t\u1EEB' }
];

var LEVEL_ORDER = ['pre-a1-starters','a1-movers','a2-flyers','a2-key'];

var PHRASE_GROUPS = { t: 'C\u1EE5m \u0111\u00E1nh l\u1EEBa', s: 'C\u1EE5m b\u00E1o hi\u1EC7u s\u1EAFp c\u00F3 \u0111\u00E1p \u00E1n', c: 'C\u1EE5m th\u01B0\u1EDDng g\u1EB7p' };

var LEVEL_LABELS = {'pre-a1-starters':'Starters','a1-movers':'Movers','a2-flyers':'Flyers','a2-key':'A2 Key'};

function getWordsForLevel(topic, matId) {
    if (!topic.levels) return [];
    if (matId === 'a2-key') return topic.levels['a2-key'] || [];
    var idx = LEVEL_ORDER.indexOf(matId);
    var allWords = [];
    for (var i = 0; i <= idx; i++) {
        var lvl = LEVEL_ORDER[i];
        if (lvl === 'a2-key') continue;
        if (topic.levels[lvl]) allWords = allWords.concat(topic.levels[lvl]);
    }
    return allWords;
}

function getWordsGrouped(topic, matId) {
    if (matId === 'a2-key') {
        var kw = topic.levels['a2-key'];
        if (!kw || !kw.length) return [];
        if (!kw[0].g) return [{ level: 'a2-key', label: 'A2 Key', words: kw }];
        // Phrase topics split into consecutive groups (kept in order so word indices stay the same)
        var out = [];
        kw.forEach(function(w) {
            var last = out[out.length - 1];
            if (last && last.level === 'grp-' + w.g) last.words.push(w);
            else out.push({ level: 'grp-' + w.g, label: PHRASE_GROUPS[w.g] || w.g, words: [w] });
        });
        return out;
    }
    var idx = LEVEL_ORDER.indexOf(matId);
    var groups = [];
    for (var i = 0; i <= idx; i++) {
        var lvl = LEVEL_ORDER[i];
        if (lvl === 'a2-key') continue;
        if (topic.levels[lvl] && topic.levels[lvl].length > 0) {
            groups.push({ level: lvl, label: LEVEL_LABELS[lvl] || lvl, words: topic.levels[lvl] });
        }
    }
    return groups;
}

function renderWordPicker(topic, matId, activityId, container, onStart) {
    var color = themeColor();
    var topicKey = '';
    var actId = activityId;
    var materialId = matId;
    Object.keys(TOPICS).forEach(function(k) { if (TOPICS[k] === topic) topicKey = k; });
    var groups = getWordsGrouped(topic, matId);
    var allWords = [];
    groups.forEach(function(g) { allWords = allWords.concat(g.words); });
    var selected = {};
    allWords.forEach(function(w, i) { selected[i] = true; });

    function globalIdx(gIdx, wIdx) {
        var offset = 0;
        for (var g = 0; g < gIdx; g++) offset += groups[g].words.length;
        return offset + wIdx;
    }

    function getSelected() {
        var result = [];
        var offset = 0;
        groups.forEach(function(g) {
            g.words.forEach(function(w, i) {
                if (selected[offset + i]) result.push(w);
            });
            offset += g.words.length;
        });
        return result;
    }

    function getSelectedIndices() {
        var result = [];
        for (var i = 0; i < allWords.length; i++) {
            if (selected[i]) result.push(i);
        }
        return result;
    }

    function countSelected() {
        var c = 0;
        for (var k in selected) if (selected[k]) c++;
        return c;
    }

    function render() {
        var cnt = countSelected();
        var total = allWords.length;
        var allChecked = cnt === total;
        var minWords = activityId === 'matching' ? 4 : activityId === 'open-box' ? 6 : 4;

        var lvlColors = {'pre-a1-starters':['#f59e0b','#fef3c7','#92400e'],'a1-movers':['#3b82f6','#dbeafe','#1e40af'],'a2-flyers':['#8b5cf6','#ede9fe','#5b21b6'],'grp-t':['#ef4444','#fee2e2','#991b1b'],'grp-s':['#16a34a','#dcfce7','#166534'],'grp-c':['#3b82f6','#dbeafe','#1e40af']};

        var html = '<div style="width:100%">'
            + ketBar('', { arrow: true, noStudent: true })
            + '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:28px;flex-wrap:wrap;gap:16px">'
            + '<div class="dict-wp-header" style="font-size:36px;font-weight:800;color:#1e293b"><i class="fa-solid fa-list-check mr-2" style="color:' + color + '"></i>Ch\u1ECDn t\u1EEB v\u1EF1ng</div>'
            + '<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">'
            + '<span class="dict-wp-counter" style="font-size:28px;color:#64748b;font-weight:600">' + cnt + ' / ' + total + ' t\u1EEB</span>'
            + '<button id="wp-toggle-all" class="dict-wp-toggle" style="padding:12px 24px;border-radius:16px;border:2px solid ' + color + ';background:' + (allChecked ? color : 'white') + ';color:' + (allChecked ? 'white' : color) + ';font-size:24px;font-weight:700;cursor:pointer;transition:all 0.2s">'
            + (allChecked ? '<i class="fa-solid fa-square-check mr-1"></i>B\u1ECF ch\u1ECDn t\u1EA5t c\u1EA3' : '<i class="fa-regular fa-square-check mr-1"></i>Ch\u1ECDn t\u1EA5t c\u1EA3') + '</button>'
            + '</div></div>';

        groups.forEach(function(g, gIdx) {
            var lc = lvlColors[g.level] || ['#64748b','#f1f5f9','#334155'];
            html += '<div style="margin-bottom:28px">'
                + '<div class="dict-wp-level-row" style="display:flex;align-items:center;gap:10px;margin-bottom:16px;flex-wrap:wrap">'
                + '<span class="dict-wp-level-label" style="padding:8px 18px;border-radius:12px;background:' + lc[1] + ';color:' + lc[2] + ';font-size:24px;font-weight:700;border:2px solid ' + lc[0] + '40">' + esc(g.label) + '</span>'
                + '<span class="dict-wp-level-count" style="font-size:22px;color:#94a3b8;font-weight:600">' + g.words.length + ' t\u1EEB</span>'
                + '<button class="wp-toggle-group dict-wp-group-toggle" data-gidx="' + gIdx + '" style="padding:8px 16px;border-radius:12px;border:2px solid ' + lc[0] + '50;background:' + lc[0] + '10;color:' + lc[0] + ';font-size:22px;font-weight:600;cursor:pointer;transition:all 0.2s">Ch\u1ECDn/B\u1ECF</button>'
                + '</div>'
                + '<div class="dict-wp-grid">';

            g.words.forEach(function(w, wIdx) {
                var idx = globalIdx(gIdx, wIdx);
                var isOn = selected[idx];
                var cardBg = isOn ? 'linear-gradient(135deg,' + color + '08,' + color + '18)' : 'white';
                var cardBorder = isOn ? color : '#e2e8f0';
                var imgPart = w.img
                    ? '<img src="' + imgUrl(w.img) + '" style="width:100px;height:100px;object-fit:contain;border-radius:12px">'
                    : (w.hint ? '<div style="width:100px;height:100px;border-radius:14px;background:' + (w.hint==='boy'?'#dbeafe':'#fce7f3') + ';display:flex;align-items:center;justify-content:center"><i class="fa-solid ' + (w.hint==='boy'?'fa-person':'fa-person-dress') + '" style="font-size:44px;color:' + (w.hint==='boy'?'#3b82f6':'#ec4899') + '"></i></div>' : '');
                html += '<div class="wp-word dict-wp-word" data-idx="' + idx + '" style="padding:10px;border-radius:16px;border:3px solid ' + cardBorder + ';background:' + cardBg + ';cursor:pointer;text-align:center;transition:all 0.2s;position:relative">'
                    + '<div class="wp-check" style="position:absolute;top:6px;right:6px;width:26px;height:26px;border-radius:7px;border:2px solid ' + (isOn ? color : '#cbd5e1') + ';background:' + (isOn ? color : 'white') + ';display:flex;align-items:center;justify-content:center;transition:all 0.2s">'
                    + (isOn ? '<i class="fa-solid fa-check" style="color:white;font-size:14px"></i>' : '') + '</div>'
                    + '<div style="display:flex;justify-content:center;margin-bottom:6px">' + imgPart + '</div>'
                    + '<div class="wp-name" style="font-size:22px;font-weight:700;color:#1e293b;line-height:1.2">' + esc(w.w) + '</div>'
                    + (w.vi ? '<div class="wp-vi" style="font-size:20px;color:#64748b;margin-top:2px">' + esc(w.vi) + '</div>' : '')
                    + '</div>';
            });
            html += '</div></div>';
        });

        var isTeacher = dictTeacherMode || sessionStorage.getItem('elm_teacher_logged_in') === 'true' || sessionStorage.getItem('elm_teacher_mode') === 'true';
        var assignBtn = (cnt >= minWords && isTeacher)
            ? '<button id="wp-assign" class="dict-wp-assign" style="padding:16px 40px;border-radius:22px;border:3px solid ' + color + ';background:white;color:' + color + ';font-size:28px;font-weight:800;cursor:pointer;transition:all 0.2s"><i class="fa-solid fa-share-nodes mr-2"></i>Giao b\u00E0i</button>'
            : '';

        html += '<div class="dict-wp-btn-bar" style="text-align:center;padding:20px 0;position:sticky;bottom:0;background:linear-gradient(transparent,#f1f5f9 30%)">'
            + '<div style="display:flex;gap:12px;justify-content:center;align-items:center;flex-wrap:wrap">'
            + '<button id="wp-start" class="dict-wp-start" ' + (cnt < minWords ? 'disabled' : '') + ' style="padding:16px 48px;border-radius:22px;border:none;background:' + (cnt >= minWords ? 'linear-gradient(135deg,' + color + ',' + color + 'cc)' : '#cbd5e1') + ';color:white;font-size:28px;font-weight:800;cursor:' + (cnt >= minWords ? 'pointer' : 'not-allowed') + ';box-shadow:' + (cnt >= minWords ? '0 6px 24px ' + color + '40' : 'none') + ';transition:all 0.2s">'
            + '<i class="fa-solid fa-play mr-2"></i>B\u1EAFt \u0111\u1EA7u (' + cnt + ' t\u1EEB)</button>'
            + assignBtn
            + '</div>'
            + (cnt < minWords ? '<div style="font-size:24px;color:#ef4444;margin-top:12px">C\u1EA7n ch\u1ECDn \u00EDt nh\u1EA5t ' + minWords + ' t\u1EEB</div>' : '')
            + '</div></div>';

        container.innerHTML = html;

        container.querySelectorAll('.wp-word').forEach(function(el) {
            el.onclick = function() {
                var idx = parseInt(el.dataset.idx);
                selected[idx] = !selected[idx];
                render();
            };
        });

        var toggleAll = document.getElementById('wp-toggle-all');
        if (toggleAll) toggleAll.onclick = function() {
            var newVal = !allChecked;
            for (var k = 0; k < allWords.length; k++) selected[k] = newVal;
            render();
        };

        container.querySelectorAll('.wp-toggle-group').forEach(function(btn) {
            btn.onclick = function() {
                var gi = parseInt(btn.dataset.gidx);
                var offset = 0;
                for (var g = 0; g < gi; g++) offset += groups[g].words.length;
                var allOn = true;
                for (var i = 0; i < groups[gi].words.length; i++) {
                    if (!selected[offset + i]) { allOn = false; break; }
                }
                for (var i = 0; i < groups[gi].words.length; i++) selected[offset + i] = !allOn;
                render();
            };
        });

        var startBtn = document.getElementById('wp-start');
        if (startBtn) startBtn.onclick = function() {
            if (countSelected() < minWords) return;
            onStart(getSelected());
        };

        var assignBtnEl = document.getElementById('wp-assign');
        if (assignBtnEl) assignBtnEl.onclick = function() {
            var selWords = getSelected();
            var indices = getSelectedIndices();
            var link = generateAssignmentLink(topicKey, materialId, actId, indices, allWords.length);
            Swal.fire({
                html: '<div style="text-align:center;padding:16px 0">'
                    + '<div style="font-size:36px;font-weight:800;color:#1e293b;margin-bottom:16px"><i class="fa-solid fa-share-nodes mr-2" style="color:' + color + '"></i>Link giao b\u00E0i</div>'
                    + '<div style="font-size:22px;color:#64748b;margin-bottom:20px">' + selWords.length + ' t\u1EEB \u0111\u00E3 ch\u1ECDn</div>'
                    + '<div style="background:#f1f5f9;border-radius:14px;padding:16px;word-break:break-all;font-size:20px;color:#334155;font-family:monospace;max-height:120px;overflow:auto;user-select:all;border:2px solid #e2e8f0">' + esc(link) + '</div>'
                    + '</div>',
                confirmButtonText: '<i class="fa-solid fa-copy mr-2"></i>Sao ch\u00E9p',
                confirmButtonColor: color,
                showCancelButton: true,
                cancelButtonText: '\u0110\u00F3ng',
                width: 600
            }).then(function(r) {
                if (r.isConfirmed) {
                    navigator.clipboard.writeText(link).then(function() {
                        Swal.fire({ icon: 'success', title: '\u0110\u00E3 sao ch\u00E9p!', timer: 1500, showConfirmButton: false });
                    });
                }
            });
        };
    }

    render();
}

// --- Setup ---
var FOLDER_TO_LEVEL = { 'starters': 'pre-a1-starters', 'movers': 'a1-movers', 'flyers': 'a2-flyers', 'a2-key': 'a2-key' };
var vocabMat = materialsData.find(function(m) { return m.id === 'vocabulary'; });
if (vocabMat && vocabMat.folders) {
    vocabMat.folders.forEach(function(folder) {
        var levelId = FOLDER_TO_LEVEL[folder.id];
        if (!levelId) return;
        folder.isVocab = true;
        if (!folder.subfolders) folder.subfolders = [];
        Object.keys(TOPICS).forEach(function(topicId) {
            if (folder.subfolders.some(function(sf) { return sf.id === topicId; })) return;
            var topic = TOPICS[topicId];
            var words = getWordsForLevel(topic, levelId);
            if (words.length === 0) return;
            folder.subfolders.push({
                id: topicId, name: topic.name, vocabTopic: topicId,
                skills: ACTIVITIES.filter(function(a) { return !topic.activities || topic.activities.indexOf(a.id) >= 0; })
                    .map(function(a) { return {id:a.id,name:a.name,icon:a.icon,description:a.description}; })
            });
        });
    });
}

// --- Vocabulary Sheet URL ---
var SEND_TO_OLD_VOCAB_SHEET = false;
var VOCAB_SHEET_URL = 'https://script.google.com/macros/s/AKfycbzdZme8EJ_8oN00OTxcow64eweaMOKznr_Xj1mPaTDgR8H14zWYN8Eoo7ukGkVXIUBsGw/exec';

function sendVocabResult(correct, total, info) {
    info = info || {};
    if (!dictStudent) return;
    if (correct > total) correct = total;
    sendVocabToOnlineSheet(correct, total, info);
    // The old separate Vocabulary sheet is no longer used (results go to Sheet 4 of the online-exercises file)
    if (!VOCAB_SHEET_URL || !SEND_TO_OLD_VOCAB_SHEET) return;
    var actName = dictCurrentActivity || '';
    var answered = info.answered != null ? Math.min(info.answered, total) : total;
    var status = info.auto ? 'T\u1EF0 N\u1ED8P (vi ph\u1EA1m 3 l\u1EA7n)' : 'Ho\u00E0n th\u00E0nh';
    // Visible in the current Sheet column "Dạng bài tập" even before the Apps Script is updated
    if (info.auto) actName += ' \u2014 T\u1EF0 N\u1ED8P do vi ph\u1EA1m, m\u1EDBi l\u00E0m ' + answered + '/' + total + ' c\u00E2u';
    var levelLabel = dictCurrentLevel || '';
    var now = new Date();
    var dateStr = (now.getDate() < 10 ? '0' : '') + now.getDate() + '/'
        + (now.getMonth() + 1 < 10 ? '0' : '') + (now.getMonth() + 1) + '/'
        + now.getFullYear() + ' '
        + (now.getHours() < 10 ? '0' : '') + now.getHours() + ':'
        + (now.getMinutes() < 10 ? '0' : '') + now.getMinutes();
    try {
        fetch(VOCAB_SHEET_URL, {
            method: 'POST',
            mode: 'no-cors',
            keepalive: true,
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify({
                studentCode: dictStudent.code || '',
                studentName: dictStudent.name + (dictStudent.englishName ? ' (' + dictStudent.englishName + ')' : ''),
                level: levelLabel,
                topic: dictCurrentTopic || '',
                exerciseType: actName,
                correct: correct,
                total: total,
                answered: answered,
                status: status,
                duration: timerStr(),
                date: dateStr
            })
        });
    } catch(e) {}
}

// Sheet 4 "VOCABULARY" of the online-exercises file (same Apps Script as MOET / Listening Dictation / Vocabulary for Reading)
function sendVocabToOnlineSheet(correct, total, info) {
    var url = typeof GAP_FILLING_WEB_APP_URL !== 'undefined' ? GAP_FILLING_WEB_APP_URL : '';
    if (!url || !dictStudent || dictTeacherMode || !total) return;
    var vio = window.getViolationReport ? window.getViolationReport() : null;
    var cheat = vio ? vio.report : null;
    if (cheat && info.auto) cheat.autoSubmitted = true;
    try {
        fetch(url, {
            method: 'POST', mode: 'no-cors', keepalive: true,
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify({
                category: 'VOCABULARY', eventType: 'result',
                name: dictStudent.name || '', englishName: dictStudent.englishName || '',
                className: dictStudent['class'] || '', studentCode: dictStudent.code || '',
                level: dictCurrentLevel || '', topic: dictCurrentTopic || '', activity: dictCurrentActivity || '',
                score: correct, total: total,
                answered: info.answered != null ? Math.min(info.answered, total) : total,
                autoSubmitted: !!info.auto,
                durationSeconds: dictTimerSeconds,
                violationCount: vio ? vio.count : 0,
                cheat: cheat
            })
        });
    } catch (e) {}
}

var dictCurrentLevel = '';
var dictCurrentTopic = '';
var dictCurrentActivity = '';

// --- Student & Anti-cheat ---
var dictStudent = null;
var dictTeacherMode = false;
var dictTimerInterval = null;
var dictTimerSeconds = 0;
var dictStudentsData = null;
var DICT_BYPASS_CODE = '968903';

function dictLoadStudents(cb) {
    if (dictStudentsData) { cb(dictStudentsData); return; }
    var xhr = new XMLHttpRequest();
    xhr.open('GET', './data/students.json');
    xhr.onload = function() {
        try { dictStudentsData = JSON.parse(xhr.responseText); } catch(e) { dictStudentsData = null; }
        cb(dictStudentsData);
    };
    xhr.onerror = function() { cb(null); };
    xhr.send();
}

function dictFindStudent(data, code) {
    if (!data || !data.classes) return null;
    for (var c = 0; c < data.classes.length; c++) {
        var cls = data.classes[c];
        for (var s = 0; s < cls.students.length; s++) {
            if (cls.students[s].code === code) {
                var st = {};
                for (var k in cls.students[s]) st[k] = cls.students[s][k];
                st['class'] = cls.name;
                return st;
            }
        }
    }
    return null;
}

function dictAskCode(onSuccess) {
    if (sessionStorage.getItem('elm_teacher_mode') === 'true') {
        dictTeacherMode = true;
        dictStudent = { name: 'Gi\u00E1o vi\u00EAn', englishName: '', 'class': '', code: DICT_BYPASS_CODE };
        onSuccess();
        return;
    }
    dictLoadStudents(function(data) {
        var color = themeColor();
        Swal.fire({
            html: '<div style="text-align:center;padding:8px 0">'
                + '<div style="width:70px;height:70px;border-radius:50%;background:linear-gradient(135deg,' + color + ',' + color + 'cc);display:flex;align-items:center;justify-content:center;margin:0 auto 16px"><i class="fa-solid fa-id-card" style="font-size:28px;color:white"></i></div>'
                + '<div style="font-size:22px;font-weight:800;color:#1e293b;margin-bottom:4px">Nh\u1EADp m\u00E3 h\u1ECDc sinh</div>'
                + '<div style="font-size:20px;color:#94a3b8">Nh\u1EADp m\u00E3 \u0111\u1EC3 b\u1EAFt \u0111\u1EA7u l\u00E0m b\u00E0i</div></div>',
            input: 'password',
            inputPlaceholder: '',
            inputAttributes: { autocomplete: 'off', style: 'text-align:center;font-size:1.5rem;font-weight:800;letter-spacing:0.15em;padding:14px;border:2px solid #e2e8f0;border-radius:14px' },
            didOpen: function(popup) {
                var inp = popup.querySelector('.swal2-input');
                var wrap = inp.parentElement;
                wrap.style.position = 'relative';
                var eyeBtn = document.createElement('button');
                eyeBtn.type = 'button';
                eyeBtn.innerHTML = '<i class="fa-solid fa-eye" style="font-size:20px;color:#94a3b8"></i>';
                eyeBtn.style.cssText = 'position:absolute;right:8px;top:50%;transform:translateY(-50%);background:none;border:none;cursor:pointer;padding:10px 12px;z-index:10';
                eyeBtn.onclick = function() {
                    var icon = eyeBtn.querySelector('i');
                    if (inp.type === 'password') { inp.type = 'text'; icon.className = 'fa-solid fa-eye-slash'; }
                    else { inp.type = 'password'; icon.className = 'fa-solid fa-eye'; }
                    icon.style.fontSize = '20px'; icon.style.color = '#94a3b8';
                };
                wrap.appendChild(eyeBtn);
                var placeEye = function() {
                    var wr = wrap.getBoundingClientRect(), ir = inp.getBoundingClientRect();
                    eyeBtn.style.right = Math.max(0, wr.right - ir.right + 2) + 'px';
                    eyeBtn.style.top = (ir.top - wr.top + ir.height / 2) + 'px';
                };
                placeEye(); setTimeout(placeEye, 350);
            },
            showCancelButton: true,
            cancelButtonText: 'Hu\u1EF7',
            confirmButtonText: '<i class="fa-solid fa-arrow-right" style="margin-right:6px"></i> Ti\u1EBFp t\u1EE5c',
            confirmButtonColor: color,
            inputValidator: function(val) {
                if (!val) return 'Vui l\u00F2ng nh\u1EADp m\u00E3 h\u1ECDc sinh';
                if (val === DICT_BYPASS_CODE) return null;
                var student = dictFindStudent(data, val.trim());
                if (!student) return 'M\u00E3 h\u1ECDc sinh kh\u00F4ng t\u1ED3n t\u1EA1i';
            }
        }).then(function(result) {
            if (!result.value) { window.history.back(); return; }
            var code = result.value;
            if (code === DICT_BYPASS_CODE) {
                dictTeacherMode = true;
                sessionStorage.setItem('elm_teacher_mode', 'true');
                dictStudent = { name: 'Gi\u00E1o vi\u00EAn', englishName: '', 'class': '', code: code };
                onSuccess();
                return;
            }
            dictTeacherMode = false;
            var student = dictFindStudent(data, code.trim());
            dictStudent = student;
            var engName = student.englishName ? '<div style="font-size:20px;font-weight:700;color:' + color + ';margin-top:2px">' + esc(student.englishName) + '</div>' : '';
            var initials = (student.englishName || student.name).charAt(0).toUpperCase();
            Swal.fire({
                html: '<div style="text-align:center;padding:10px 0">'
                    + '<div style="width:90px;height:90px;border-radius:50%;background:linear-gradient(135deg,' + color + ',' + color + 'bb);display:flex;align-items:center;justify-content:center;margin:0 auto 16px;box-shadow:0 8px 24px ' + color + '40;position:relative">'
                    + '<span style="font-size:36px;font-weight:800;color:white">' + initials + '</span>'
                    + '<div style="position:absolute;bottom:2px;right:2px;width:24px;height:24px;background:#22c55e;border-radius:50%;border:3px solid white;display:flex;align-items:center;justify-content:center"><i class="fa-solid fa-check" style="font-size:20px;color:white"></i></div></div>'
                    + '<div style="font-size:24px;font-weight:800;color:#1e293b;margin-bottom:2px">' + esc(student.name) + '</div>'
                    + engName
                    + '<div style="display:flex;gap:12px;justify-content:center;margin-top:14px">'
                    + '<div style="background:linear-gradient(135deg,#f1f5f9,#e2e8f0);padding:8px 18px;border-radius:12px;display:flex;align-items:center;gap:6px"><i class="fa-solid fa-school" style="color:' + color + ';font-size:20px"></i><span style="font-weight:700;color:#334155;font-size:20px">' + esc(student['class']) + '</span></div>'
                    + '<div style="background:linear-gradient(135deg,#f1f5f9,#e2e8f0);padding:8px 18px;border-radius:12px;display:flex;align-items:center;gap:6px"><i class="fa-solid fa-hashtag" style="color:' + color + ';font-size:20px"></i><span style="font-weight:700;color:#334155;font-size:20px">' + esc(student.code) + '</span></div>'
                    + '</div></div>',
                confirmButtonText: '<i class="fa-solid fa-rocket" style="margin-right:6px"></i> B\u1EAFt \u0111\u1EA7u l\u00E0m b\u00E0i',
                cancelButtonText: '<i class="fa-solid fa-arrow-left" style="margin-right:4px"></i> Quay l\u1EA1i',
                showCancelButton: true,
                confirmButtonColor: color,
                width: 420
            }).then(function(r) {
                if (!r.isConfirmed) { dictAskCode(onSuccess); return; }
                onSuccess();
            });
        });
    });
}

// --- Timer ---
var dictTimerStart = 0;
var dictRun = 0;   // id of the attempt that is currently allowed to finish
function startTimer() {
    stopTimer();
    dictRun++;
    if (window.resetViolationCounts) window.resetViolationCounts();   // each attempt starts with 0 violations
    if (window.resetAntiSpam) window.resetAntiSpam();
    dictTimerSeconds = 0;
    dictTimerStart = Date.now();
    dictTimerInterval = setInterval(function() {
        dictTimerSeconds = Math.floor((Date.now() - dictTimerStart) / 1000);
        var el = document.getElementById('dict-timer');
        if (el) {
            var m = Math.floor(dictTimerSeconds / 60);
            var s = dictTimerSeconds % 60;
            el.textContent = (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
        }
    }, 1000);
}
function stopTimer() {
    if (dictTimerInterval) {
        clearInterval(dictTimerInterval); dictTimerInterval = null;
        if (dictTimerStart) dictTimerSeconds = Math.floor((Date.now() - dictTimerStart) / 1000);
    }
}
function timerStr() {
    var m = Math.floor(dictTimerSeconds / 60);
    var s = dictTimerSeconds % 60;
    return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
}

// --- KET-style top bar (same look as the KET test screens) ---
function ketStudent() {
    if (dictStudent) {
        var eng = dictStudent.englishName ? ' (' + esc(dictStudent.englishName) + ')' : '';
        return '<span class="ket-stud"><i class="fa-solid fa-user-check"></i><span class="ket-stud-name">' + esc(dictStudent.name) + eng + '</span>'
            + (dictStudent['class'] ? '<span class="ket-sep">|</span><span class="ket-stud-class">' + esc(dictStudent['class']) + '</span>' : '') + '</span>';
    }
    if (dictTeacherMode) return '<span class="ket-stud"><i class="fa-solid fa-user-check"></i><span class="ket-stud-name">Gi\u00E1o vi\u00EAn</span></span>';
    return '';
}
// icon: 'x' closes the activity (history back); otherwise a hash to go back to
function ketBar(rightHtml, opts) {
    opts = opts || {};
    var title = opts.title != null ? opts.title
        : (dictCurrentActivity && dictCurrentTopic ? '<span class="ket-t-topic">' + esc(dictCurrentTopic) + ' \u00B7 </span>' + esc(dictCurrentActivity) : esc(dictCurrentTopic || dictCurrentActivity || ''));
    // Students may not go up to a parent of the link they were given: no back arrow there
    if (opts.backHash && window.studentMayOpen && !window.studentMayOpen(opts.backHash)) opts.backHash = null, opts.noBack = true;
    var btn = opts.noBack ? '<span class="ket-x" aria-hidden="true" style="visibility:hidden"></span>'
        : opts.arrow
        ? '<button class="ket-x" onclick="window.history.back()" title="Quay l\u1EA1i"><i class="fa-solid fa-arrow-left"></i></button>'
        : opts.backHash
        ? '<button class="ket-x" onclick="window.location.hash=\'' + opts.backHash + '\'" title="Quay l\u1EA1i"><i class="fa-solid fa-arrow-left"></i></button>'
        : '<button class="ket-x" onclick="window.history.back()" title="Tho\u00E1t"><i class="fa-solid fa-xmark"></i></button>';
    return '<div class="ket-bar">' + btn
        + '<div class="ket-titles"><span class="ket-title">' + title + '</span>'
        + (opts.sub ? '<span class="ket-subtitle">' + opts.sub + '</span>' : '') + '</div>'
        + '<div class="ket-right">' + (opts.noStudent ? '' : ketStudent()) + (rightHtml || '') + '</div></div>';
}
function ketInstr(text) {
    return '<p class="ket-instr"><i class="fa-solid fa-circle-info"></i> ' + text + '</p>';
}
function backBtn() { return ''; }
function timerHtml() {
    return '<span class="ket-chip ket-timer"><i class="fa-solid fa-clock"></i><span id="dict-timer">' + timerStr() + '</span></span>';
}
function counterHtml(correct, wrong) {
    return '<span class="ket-chip ket-count"><span style="color:#16a34a"><i class="fa-solid fa-check"></i> ' + correct + '</span>'
        + '<span style="color:#dc2626"><i class="fa-solid fa-xmark"></i> ' + wrong + '</span></span>';
}
function activityHeader(qText, correct, wrong, color) {
    return ketBar(timerHtml() + counterHtml(correct, wrong))
        + '<div class="ket-qrow"><span class="dict-act-q">' + qText + '</span></div>';
}
// Student name/class now lives in the top bar
function studentInfoBar() { return ''; }

// --- Anti-cheat ---
function enableDictAntiCheat() {
    if (dictTeacherMode) return;
    window.dictExerciseActive = true;
    if (dictOverlay) dictOverlay.classList.add('test-no-select');
}
function disableDictAntiCheat() {
    window.dictExerciseActive = false;
    window.dictAutoSubmit = null;
    if (dictOverlay) dictOverlay.classList.remove('test-no-select');
}

// --- Fullscreen overlay ---
var dictOverlay = null;
var dictContent = null;
// Phones: no zoom (the control is hidden there; pinch-zoom works instead)
var dictZoom = (window.matchMedia && matchMedia('(max-width: 768px)').matches) ? 1 : parseFloat(localStorage.getItem('dict_zoom') || '1');

function buildZoomControls() {
    var bar = document.createElement('div');
    bar.id = 'dict-zoom-bar';
    bar.style.cssText = 'position:fixed;bottom:24px;right:24px;z-index:9995;display:flex;align-items:center;gap:8px;background:white;border-radius:20px;padding:8px 12px;box-shadow:0 4px 20px rgba(0,0,0,0.15);border:2px solid #e2e8f0';
    bar.innerHTML = '<button id="dz-minus" style="width:44px;height:44px;border-radius:50%;border:2px solid #e2e8f0;background:white;cursor:pointer;font-size:24px;font-weight:800;color:#64748b;display:flex;align-items:center;justify-content:center">−</button>'
        + '<span id="dz-label" style="font-size:20px;font-weight:700;color:#1e293b;min-width:52px;text-align:center">' + Math.round(dictZoom * 100) + '%</span>'
        + '<button id="dz-plus" style="width:44px;height:44px;border-radius:50%;border:2px solid #e2e8f0;background:white;cursor:pointer;font-size:24px;font-weight:800;color:#64748b;display:flex;align-items:center;justify-content:center">+</button>';
    document.body.appendChild(bar);
    document.getElementById('dz-minus').onclick = function() { setDictZoom(dictZoom - 0.1); };
    document.getElementById('dz-plus').onclick = function() { setDictZoom(dictZoom + 0.1); };
}

function removeZoomControls() {
    var bar = document.getElementById('dict-zoom-bar');
    if (bar) bar.remove();
}

function setDictZoom(val) {
    dictZoom = Math.round(Math.max(0.5, Math.min(2.0, val)) * 10) / 10;
    try { localStorage.setItem('dict_zoom', String(dictZoom)); } catch(e) {}
    applyDictZoom();
    var label = document.getElementById('dz-label');
    if (label) label.textContent = Math.round(dictZoom * 100) + '%';
}

function applyDictZoom() {
    if (!dictOverlay) return;
    dictOverlay.style.zoom = String(dictZoom);
    dictOverlay.style.width = (100 / dictZoom) + 'vw';
    dictOverlay.style.height = (100 / dictZoom) + 'vh';
    var obOverlay = document.getElementById('ob-fullscreen');
    if (obOverlay) {
        obOverlay.style.zoom = String(dictZoom);
        obOverlay.style.width = (100 / dictZoom) + 'vw';
        obOverlay.style.height = (100 / dictZoom) + 'vh';
    }
}

function openDictOverlay() {
    if (dictOverlay) return dictContent;
    dictOverlay = document.createElement('div');
    dictOverlay.id = 'dict-fullscreen';
    dictOverlay.style.cssText = 'position:fixed;top:0;left:0;background:#f1f5f9;z-index:999;display:flex;flex-direction:column;padding:2cm;box-sizing:border-box;overflow:auto';
    dictOverlay.style.zoom = String(dictZoom);
    dictOverlay.style.width = (100 / dictZoom) + 'vw';
    dictOverlay.style.height = (100 / dictZoom) + 'vh';
    dictContent = dictOverlay;
    document.body.appendChild(dictOverlay);
    removeZoomControls();
    buildZoomControls();
    return dictContent;
}

window.closeDictOverlay = closeDictOverlay;
function closeDictOverlay() {
    stopTimer();
    disableDictAntiCheat();
    if (dictOverlay) { dictOverlay.remove(); dictOverlay = null; dictContent = null; }
    removeZoomControls();
    if (typeof exitFullscreen === 'function') exitFullscreen();
}
function resetDictOverlay() {
    stopTimer();
    disableDictAntiCheat();
    if (dictOverlay) { dictOverlay.remove(); dictOverlay = null; dictContent = null; }
    return openDictOverlay();
}

window.addEventListener('hashchange', function() {
    var h = window.location.hash || '';
    var parts = h.replace('#/', '').split('/');
    var isVocabOverlay = (parts[0] === 'material' && parts[1] === 'vocabulary' && parts.length >= 3);
    if (!isVocabOverlay) closeDictOverlay();
});

window.renderDictTopics = function(materialId, folderId, folder) {
    var box = resetDictOverlay();
    var color = themeColor();
    var levelId = FOLDER_TO_LEVEL[folderId] || materialId;
    var subs = folder.subfolders || [];
    var lvl = LEVEL_LABELS[levelId] || folder.name || '';
    var html = ketBar('<span class="ket-chip">' + subs.length + ' ch\u1EE7 \u0111\u1EC1</span>', { backHash: '#/material/' + materialId, title: 'I Dictionary', sub: esc(lvl), noStudent: true })
        + '<div class="ket-panel" style="--theme:' + color + '">'
        + '<div class="ket-panel-hd"><h2>' + esc(lvl || 'I Dictionary') + '</h2><p>Ch\u1ECDn ch\u1EE7 \u0111\u1EC1</p></div>'
        + '<div class="dict-topic-grid">';
    var topicColors = ['#3b82f6','#8b5cf6','#ec4899','#f59e0b','#10b981','#ef4444','#06b6d4','#f97316','#6366f1','#14b8a6','#e11d48','#84cc16'];
    subs.forEach(function(sf, si) {
        var topic = TOPICS[sf.vocabTopic];
        var icon = topic ? topic.icon : 'fa-folder';
        var wordCount = topic ? getWordsForLevel(topic, levelId).length : 0;
        var tc = topicColors[si % topicColors.length];
        tc = color;
        html += '<a class="dict-topic-card ket-tile" href="#/material/' + materialId + '/' + folderId + '/' + sf.id + '" style="padding:28px 16px;border-radius:24px;cursor:pointer;text-align:center;text-decoration:none;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;transition:all 0.2s;box-shadow:0 2px 12px ' + tc + '15" onmouseenter="this.style.transform=\'scale(1.04)\';this.style.boxShadow=\'0 8px 30px ' + tc + '30\';this.style.borderColor=\'' + tc + '60\'" onmouseleave="this.style.transform=\'\';this.style.boxShadow=\'0 2px 12px ' + tc + '15\';this.style.borderColor=\'' + tc + '30\'">'
            + '<div class="dict-icon-box" style="width:64px;height:64px;border-radius:16px;background:' + tc + '15;display:flex;align-items:center;justify-content:center"><i class="fa-solid ' + icon + '" style="font-size:32px;color:' + tc + '"></i></div>'
            + '<span class="dict-card-name" lang="en" style="font-size:26px;font-weight:700;color:#1e293b">' + esc(sf.name) + '</span>'
            + '<span class="dict-card-count" style="font-size:22px;color:#94a3b8;font-weight:500">' + wordCount + ' t\u1EEB</span></a>';
    });
    html += '</div></div>';
    box.innerHTML = html;
};

window.renderDictActivities = function(materialId, folderId, subfolderId, subfolder) {
    var box = resetDictOverlay();
    var color = themeColor();
    var levelId = FOLDER_TO_LEVEL[folderId] || materialId;
    var skills = subfolder.skills || [];
    var topic = TOPICS[subfolder.vocabTopic];
    var wordCount = topic ? getWordsForLevel(topic, levelId).length : 0;
    var html = ketBar('<span class="ket-chip">' + wordCount + ' t\u1EEB</span>', { backHash: '#/material/' + materialId + '/' + folderId, title: esc(subfolder.name), sub: esc(LEVEL_LABELS[levelId] || ''), noStudent: true })
        + '<div class="ket-panel" style="--theme:' + color + '">'
        + '<div class="ket-panel-hd"><h2><i class="fa-solid ' + (topic ? topic.icon : 'fa-folder') + '" style="color:' + color + ';margin-right:12px"></i>' + esc(subfolder.name) + '</h2><p>Ch\u1ECDn d\u1EA1ng b\u00E0i</p></div>'
        + '<div class="dict-act-grid">';
    var actColors = ['#3b82f6','#8b5cf6','#ec4899','#f59e0b','#10b981','#ef4444','#06b6d4'];
    skills.forEach(function(s, si) {
        var ac = actColors[si % actColors.length];
        ac = color;
        html += '<a class="dict-act-card ket-tile" href="#/material/' + materialId + '/' + folderId + '/' + subfolderId + '/' + s.id + '" style="padding:28px 16px;border-radius:24px;cursor:pointer;text-align:center;text-decoration:none;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;transition:all 0.2s;box-shadow:0 2px 12px ' + ac + '12" onmouseenter="this.style.transform=\'scale(1.04)\';this.style.boxShadow=\'0 8px 30px ' + ac + '25\';this.style.borderColor=\'' + ac + '60\'" onmouseleave="this.style.transform=\'\';this.style.boxShadow=\'0 2px 12px ' + ac + '12\';this.style.borderColor=\'' + ac + '30\'">'
            + '<div class="dict-icon-box" style="width:72px;height:72px;border-radius:18px;background:' + ac + '12;display:flex;align-items:center;justify-content:center"><i class="fa-solid ' + (s.icon || 'fa-gamepad') + '" style="font-size:36px;color:' + ac + '"></i></div>'
            + '<span class="dict-card-name" style="font-size:28px;font-weight:700;color:#1e293b">' + esc(s.name) + '</span>'
            + (s.description ? '<span style="font-size:22px;color:#94a3b8">' + esc(s.description) + '</span>' : '')
            + '</a>';
    });
    html += '</div></div>';
    box.innerHTML = html;
};

// --- Utilities ---
function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
}
function imgUrl(path) { return path.indexOf('http') === 0 ? path : IMG_BASE + path; }
// British and American spellings count as the same answer (window.ukUsCanon in app.js: colour = color, centre = center …)
function normAns(s) { var v = String(s).replace(/[\u2018\u2019\u02BC\u0060\u00B4]/g, "'").replace(/\s+/g, ' ').trim().toLowerCase(); return window.ukUsCanon ? window.ukUsCanon(v) : v; }
function esc(s) { return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;'); }
function hintHtml(w, size) {
    if (w.img) return '<img src="' + imgUrl(w.img) + '" style="width:' + size + ';height:' + size + ';object-fit:contain">';
    if (!w.hint && w.vi) {
        // No picture: show the Vietnamese meaning in its place
        var px = parseInt(size), pct = String(size).indexOf('%') > -1;
        var fs = pct ? 22 : Math.max(20, Math.min(52, Math.round(px / (w.vi.length > 18 ? 9 : 7))));
        return '<div class="dict-vi-card" style="width:' + size + ';' + (pct ? 'aspect-ratio:1;' : 'height:' + size + ';') + 'box-sizing:border-box;border-radius:24px;background:#f0fdf4;border:4px solid #86efac;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:12px;text-align:center">'
            + (pct || px < 200 ? '' : '<span style="font-size:22px;font-weight:700;color:#16a34a;text-transform:uppercase;letter-spacing:1px">Ngh\u0129a ti\u1EBFng Vi\u1EC7t</span>')
            + '<span class="dict-vi-text" style="font-size:' + fs + 'px;font-weight:700;color:#14532d;line-height:1.25;overflow-wrap:break-word">' + esc(w.vi) + '</span></div>';
    }
    var icon = w.hint === 'boy' ? 'fa-person' : 'fa-person-dress';
    var clr = w.hint === 'boy' ? '#3b82f6' : '#ec4899';
    var label = w.hint === 'boy' ? "A boy's name" : "A girl's name";
    return '<div style="width:' + size + ';height:' + size + ';border-radius:24px;background:' + clr + '15;border:4px solid ' + clr + '40;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px">'
        + '<i class="fa-solid ' + icon + '" style="font-size:' + (parseInt(size)/2.5) + 'px;color:' + clr + '"></i>'
        + '<span style="font-size:30px;font-weight:700;color:' + clr + '">' + label + '</span></div>';
}
function themeColor() {
    var el = document.getElementById('view-detail');
    return (el && el.style.getPropertyValue('--theme-color')) || '#E8A838';
}

// --- TTS ---
// One shared speech helper. Works around common browser problems:
// voices that load late, Chrome dropping speak() right after cancel(),
// Chrome getting stuck "paused", and in-app browsers (Zalo, Facebook)
// that have no speech at all.
var ttsVoice = null, ttsWarned = false, ttsUtter = null;
function ttsPickVoice() {
    if (typeof speechSynthesis === 'undefined') return null;
    var voices = speechSynthesis.getVoices() || [];
    var en = voices.filter(function(v) { return /^en[-_]/i.test(v.lang) || v.lang === 'en'; });
    ttsVoice = en.find(function(v) { return /en[-_]GB/i.test(v.lang) && v.localService; })
        || en.find(function(v) { return /en[-_]GB/i.test(v.lang); })
        || en.find(function(v) { return /en[-_]US/i.test(v.lang); })
        || en[0] || null;
    return ttsVoice;
}
if (typeof speechSynthesis !== 'undefined') {
    ttsPickVoice();
    if ('onvoiceschanged' in speechSynthesis) speechSynthesis.onvoiceschanged = ttsPickVoice;
}
function ttsWarn(msg) {
    if (ttsWarned) return;
    ttsWarned = true;
    var t = document.createElement('div');
    t.id = 'dict-tts-warning';
    t.style.cssText = 'position:fixed;left:50%;top:24px;transform:translateX(-50%);z-index:100000;max-width:min(680px,92vw);background:#1e293b;color:white;padding:16px 22px;border-radius:16px;font-size:20px;line-height:1.4;box-shadow:0 10px 30px rgba(0,0,0,.3);display:flex;gap:14px;align-items:flex-start';
    t.innerHTML = '<i class="fa-solid fa-volume-xmark" style="font-size:24px;margin-top:2px;color:#fbbf24"></i><div style="flex:1">' + msg + '</div>'
        + '<button style="background:none;border:none;color:#94a3b8;font-size:24px;cursor:pointer;padding:0 4px" aria-label="close">&times;</button>';
    t.querySelector('button').onclick = function() { t.remove(); };
    document.body.appendChild(t);
    setTimeout(function() { if (t.parentNode) t.remove(); }, 12000);
}
var TTS_NO_SUPPORT = 'Thi\u1EBFt b\u1ECB/tr\u00ECnh duy\u1EC7t n\u00E0y kh\u00F4ng \u0111\u1ECDc \u0111\u01B0\u1EE3c ti\u1EBFng Anh. N\u1EBFu b\u1EA1n m\u1EDF link trong Zalo/Facebook/Messenger, h\u00E3y b\u1EA5m <b>\u22EE</b> \u2192 <b>M\u1EDF b\u1EB1ng tr\u00ECnh duy\u1EC7t</b> (Chrome ho\u1EB7c Safari).';
var TTS_FAILED = 'Kh\u00F4ng ph\u00E1t \u0111\u01B0\u1EE3c \u00E2m thanh. H\u00E3y ki\u1EC3m tra \u00E2m l\u01B0\u1EE3ng, t\u1EAFt ch\u1EBF \u0111\u1ED9 im l\u1EB7ng (iPhone: g\u1EA1t c\u00F4ng t\u1EAFc b\u00EAn h\u00F4ng), ho\u1EB7c m\u1EDF b\u1EB1ng Chrome/Safari.';
// Recorded audio first: every vocabulary word/phrase has an mp3 (Kokoro, British voice, 2027-01-02) named by
// vocabAudioKey(text). Many school/home computers have no English voice for speechSynthesis, so the speaker
// button stayed silent with no error. The browser voice is only used when the mp3 is missing or cannot play.
var VOCAB_AUDIO_BASE = 'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/audio/vocabulary/';
function vocabAudioKey(t) {
    var h = 0x811c9dc5;
    for (var i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
    return ('0000000' + h.toString(16)).slice(-8);
}
var vocabAudio = null, vocabAudioSeq = 0;
function speak(word) {
    if (!word) return;
    word = String(word);
    var seq = ++vocabAudioSeq;
    try {
        if (typeof speechSynthesis !== 'undefined' && (speechSynthesis.speaking || speechSynthesis.pending)) speechSynthesis.cancel();
        if (!vocabAudio) vocabAudio = new Audio();
        var a = vocabAudio;
        a.pause();
        var fellBack = false;
        var fallback = function() { if (fellBack || seq !== vocabAudioSeq) return; fellBack = true; speakTts(word); };
        a.onerror = fallback;
        a.src = VOCAB_AUDIO_BASE + vocabAudioKey(word) + '.mp3';
        var p = a.play();
        if (p && p.catch) p.catch(function(e) { if (e && e.name === 'AbortError') return; fallback(); });
    } catch (e) { speakTts(word); }
}
function speakTts(word) {
    if (typeof speechSynthesis === 'undefined' || typeof SpeechSynthesisUtterance === 'undefined') { ttsWarn(TTS_NO_SUPPORT); return; }
    var synth = speechSynthesis;
    var u = new SpeechSynthesisUtterance(String(word));
    u.lang = 'en-GB'; u.rate = 0.9;
    var v = ttsVoice || ttsPickVoice();
    if (v) { u.voice = v; u.lang = v.lang; }
    var started = false;
    u.onstart = function() { started = true; };
    u.onerror = function(e) {
        var err = e && e.error;
        if (err && err !== 'interrupted' && err !== 'canceled') ttsWarn(TTS_FAILED);
    };
    // some computers accept speak() but have no voice at all: nothing starts and no error comes
    setTimeout(function() { if (!started && !synth.speaking) ttsWarn(TTS_FAILED); }, 2500);
    ttsUtter = u; // keep a reference so the browser does not drop it early
    var busy = synth.speaking || synth.pending;
    if (busy) synth.cancel();
    if (synth.paused) synth.resume();
    if (busy) setTimeout(function() { synth.speak(u); }, 80);
    else synth.speak(u);
}
window.dictSpeak = speak;
function speakerBtn(word, size) {
    var sz = size || '42px';
    return '<button type="button" data-w="' + esc(word) + '" onclick="event.stopPropagation();event.preventDefault();dictSpeak(this.getAttribute(\'data-w\'))" style="background:none;border:none;cursor:pointer;padding:9px 15px;font-size:' + sz + ';color:#3b82f6;vertical-align:middle;flex-shrink:0" title="Nghe"><i class="fa-solid fa-volume-high"></i></button>';
}

// --- Sound Effects ---
var sfxCtx = null;
function playSfx(type) {
    try {
        // Reuse one AudioContext: Safari allows only a few, so creating one per sound goes silent
        if (!sfxCtx) sfxCtx = new (window.AudioContext || window.webkitAudioContext)();
        var ctx = sfxCtx;
        if (ctx.state === 'suspended' && ctx.resume) ctx.resume();
        var osc = ctx.createOscillator();
        var gain = ctx.createGain();
        osc.connect(gain); gain.connect(ctx.destination);
        if (type === 'correct') {
            osc.type = 'sine';
            osc.frequency.setValueAtTime(523, ctx.currentTime);
            osc.frequency.setValueAtTime(659, ctx.currentTime + 0.1);
            osc.frequency.setValueAtTime(784, ctx.currentTime + 0.2);
            osc.frequency.setValueAtTime(1047, ctx.currentTime + 0.3);
            gain.gain.setValueAtTime(0.35, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);
            osc.start(ctx.currentTime); osc.stop(ctx.currentTime + 0.5);
        } else {
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(350, ctx.currentTime);
            osc.frequency.setValueAtTime(180, ctx.currentTime + 0.2);
            gain.gain.setValueAtTime(0.25, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4);
            osc.start(ctx.currentTime); osc.stop(ctx.currentTime + 0.4);
        }
    } catch(e) {}
}

// --- Visual Effects ---
function showConfetti(el) {
    if (!el) return;
    var rect = el.getBoundingClientRect();
    var cx = rect.left + rect.width / 2;
    var cy = rect.top + rect.height / 2;
    var colors = ['#22c55e','#3b82f6','#f59e0b','#ef4444','#a855f7','#ec4899'];
    for (var i = 0; i < 20; i++) {
        var dot = document.createElement('div');
        var angle = (Math.PI * 2 / 20) * i + Math.random() * 0.5;
        var dist = 60 + Math.random() * 100;
        var sz = 8 + Math.random() * 10;
        dot.style.cssText = 'position:fixed;z-index:99999;pointer-events:none;border-radius:50%;width:' + sz + 'px;height:' + sz + 'px;background:' + colors[i % colors.length] + ';left:' + cx + 'px;top:' + cy + 'px;transition:all 0.6s cubic-bezier(.17,.67,.24,1.2);opacity:1';
        document.body.appendChild(dot);
        setTimeout(function(d, a, ds) {
            d.style.left = (cx + Math.cos(a) * ds) + 'px';
            d.style.top = (cy + Math.sin(a) * ds) + 'px';
            d.style.opacity = '0';
            d.style.transform = 'scale(0)';
        }.bind(null, dot, angle, dist), 10);
        setTimeout(function(d) { d.remove(); }.bind(null, dot), 700);
    }
}

function showWrongX(el) {
    if (!el) return;
    var rect = el.getBoundingClientRect();
    var x = document.createElement('div');
    x.style.cssText = 'position:fixed;z-index:99999;pointer-events:none;font-size:80px;font-weight:900;color:#ef4444;left:' + (rect.left + rect.width/2 - 30) + 'px;top:' + (rect.top + rect.height/2 - 45) + 'px;opacity:1;transition:all 0.5s;text-shadow:0 2px 10px rgba(239,68,68,0.5)';
    x.textContent = '\u2717';
    document.body.appendChild(x);
    setTimeout(function() { x.style.opacity = '0'; x.style.transform = 'scale(1.5) translateY(-20px)'; }, 50);
    setTimeout(function() { x.remove(); }, 600);
}

function showEffect(el, isCorrect) {
    if (!el) return;
    if (isCorrect) {
        el.style.transition = 'transform 0.3s, box-shadow 0.3s, border-color 0.3s, background 0.3s';
        el.style.transform = 'scale(1.08)';
        el.style.boxShadow = '0 0 30px rgba(34,197,94,0.5), 0 0 60px rgba(34,197,94,0.2)';
        showConfetti(el);
        setTimeout(function() { el.style.transform = ''; el.style.boxShadow = ''; }, 800);
    } else {
        el.classList.add('shake-anim');
        showWrongX(el);
        setTimeout(function() { el.classList.remove('shake-anim'); }, 500);
    }
}

// inject animations
(function() {
    var st = document.createElement('style');
    st.textContent = '@keyframes vocab-shake{0%,100%{transform:translateX(0)}20%,60%{transform:translateX(-10px)}40%,80%{transform:translateX(10px)}}.shake-anim{animation:vocab-shake 0.4s ease}'
        + '@keyframes vocab-bounce{0%{transform:scale(1)}30%{transform:scale(1.15)}60%{transform:scale(0.95)}100%{transform:scale(1)}}.bounce-anim{animation:vocab-bounce 0.5s ease}'
        + '@keyframes vocab-glow{0%{box-shadow:0 0 5px rgba(34,197,94,0.3)}50%{box-shadow:0 0 40px rgba(34,197,94,0.6),0 0 80px rgba(34,197,94,0.3)}100%{box-shadow:0 0 5px rgba(34,197,94,0.3)}}.glow-anim{animation:vocab-glow 0.8s ease}'
        + '.ob-swal-container{z-index:99999!important}'
        + '.dict-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:36px;flex-wrap:wrap;gap:12px}'
        + '.dict-header-left{display:flex;align-items:center;gap:16px}'
        + '.dict-header-title{font-size:42px;font-weight:800;color:#1e293b}'
        + '.dict-header-count{font-size:28px;color:#94a3b8;font-weight:600}'
        + '.dict-back-btn{width:52px;height:52px;border-radius:50%;border:3px solid #e2e8f0;background:white;cursor:pointer;font-size:26px;color:#94a3b8;display:flex;align-items:center;justify-content:center;flex-shrink:0}'
        + '.dict-topic-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:20px;flex:1;align-content:start}'
        + '.dict-act-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:20px;flex:1;align-content:start}'
        + '.dict-wp-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:10px}'
        // ---- KET look: white top bar, white panels/cards on a light page ----
        + '#dict-fullscreen{--dict-pad:2cm;padding:0 var(--dict-pad) var(--dict-pad)!important;background:#f8fafc!important}'
        + '.ket-bar{position:sticky;top:0;z-index:30;display:flex;align-items:center;gap:16px;background:#fff;margin:0 calc(-1 * var(--dict-pad)) 24px;padding:12px 24px;border-bottom:1px solid #e2e8f0;box-shadow:0 1px 3px rgba(15,23,42,.06)}'
        + '.ket-x{width:52px;height:52px;border-radius:50%;border:none;background:transparent;color:#64748b;font-size:28px;cursor:pointer;flex-shrink:0;display:flex;align-items:center;justify-content:center}'
        + '.ket-x:hover{background:#f1f5f9;color:#1e293b}'
        + '.ket-titles{display:flex;flex-direction:column;min-width:0;flex:1 1 auto}'
        + '.ket-title{font-size:26px;font-weight:700;color:#1e293b;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
        + '.ket-subtitle{font-size:20px;color:#64748b;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
        + '.ket-right{margin-left:auto;display:flex;align-items:center;gap:14px;flex-shrink:0}'
        + '.ket-stud{display:flex;align-items:center;gap:10px;font-size:22px;white-space:nowrap;min-width:0}'
        + '.ket-stud>i{color:#1d63ab;font-size:22px}'
        + '.ket-stud-name{font-weight:700;color:#1e293b;overflow:hidden;text-overflow:ellipsis}'
        + '.ket-sep{color:#cbd5e1}.ket-stud-class{color:#64748b}'
        + '.ket-chip{display:inline-flex;align-items:center;gap:10px;padding:8px 16px;border-radius:12px;background:#f1f5f9;font-size:22px;font-weight:700;color:#475569;white-space:nowrap}'
        + '.ket-chip i{font-size:20px}'
        + '.ket-count{gap:16px;background:#fff;border:1px solid #e2e8f0}'
        + '.ket-qrow{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px}'
        + '.ket-qrow .dict-act-q,.ket-qrow .dict-match-title{font-size:26px;font-weight:700;color:#475569}'
        + '.ket-instr{font-size:22px;color:#64748b;font-style:italic;margin:0 0 14px}.ket-instr i{color:#64748b;font-style:normal}'
        + '.ket-progress{width:100%;height:10px;background:#e2e8f0;border-radius:99px;overflow:hidden;margin-bottom:24px}'
        + '.ket-progress>div{height:100%;border-radius:99px;transition:width .4s}'
        + '.dict-quiz-layout,.tf-layout,#match-area{background:#fff;border:1px solid #e2e8f0;border-radius:24px;box-shadow:0 1px 3px rgba(15,23,42,.06);padding:36px}'
        + '.ket-letter{width:56px;height:56px;border-radius:50%;background:#dfeeff;color:#1d63ab;font-size:28px;font-weight:800;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0}'
        + '.ket-panel{background:#fff;border-radius:28px;box-shadow:0 4px 24px rgba(15,23,42,.06);padding:40px;max-width:1400px;width:100%;margin:0 auto;box-sizing:border-box}'
        + '.ket-panel-hd{padding-bottom:24px;margin-bottom:28px;border-bottom:1px solid #f1f5f9}'
        + '.ket-panel-hd h2{font-size:36px;font-weight:800;color:#1e293b;margin:0}'
        + '.ket-panel-hd p{font-size:22px;font-weight:600;color:var(--theme);margin:6px 0 0}'
        + '.ket-tile{border:2px solid transparent!important;background:color-mix(in srgb,var(--theme) 12%,white)!important;box-shadow:0 1px 2px rgba(15,23,42,.05)}'
        + '.ket-tile:hover{border-color:var(--theme)!important}'
        + '.ket-tile .dict-icon-box{background:white!important}'
        + '.ket-tile .dict-card-name{color:color-mix(in srgb,var(--theme) 75%,#0f172a)!important}'
        + '@media(max-width:768px){'
        + '#dict-fullscreen{--dict-pad:12px}'
        + '.ket-bar{flex-wrap:wrap;gap:4px 10px;padding:8px 12px;margin-bottom:14px}'
        + '.ket-x{width:44px;height:44px;font-size:24px}'
        + '.ket-titles{flex:1 1 0}'
        + '.ket-title{font-size:20px}'
        + '.ket-right{display:contents}'
        + '.ket-right>.ket-chip{flex-shrink:0}'
        + '.ket-t-topic{display:none}'
        + '.dict-quiz-grid{grid-template-columns:1fr!important;gap:10px!important}'
        + '.dict-quiz-opts{width:100%;max-width:none!important}'
        + '.verb-layout{flex-direction:column!important;gap:14px!important}'
        + '.verb-card{width:100%!important;padding:16px 12px!important;border-width:3px!important}'
        + '.verb-v1{font-size:40px!important;margin:2px 0 4px!important}'
        + '.verb-vi{font-size:22px!important}'
        + '.verb-cols{gap:10px!important}'
        + '.verb-label{font-size:20px!important;margin-bottom:6px!important}'
        + '.verb-hint{font-size:24px!important;letter-spacing:4px!important}'
        + '.verb-input{font-size:24px!important;padding:12px 6px!important;border-width:3px!important}'
        + '.verb-tile{width:40px!important;height:40px!important;font-size:22px!important;border-width:2px!important;border-radius:10px!important}'
        + '.dict-quiz-grid .vocab-opt{padding:12px 14px!important;gap:12px!important}'
        + '#match-area{padding:10px!important;gap:12px!important}'
        + '.match-row>div:nth-child(2){display:none!important}'
        + '.match-word,.match-img{min-width:0;flex:1 1 0!important}'
        + '.ket-stud{order:10;flex:1 0 100%;font-size:20px;padding-left:4px}'
        + '.ket-stud>i{font-size:20px}'
        + '.ket-chip{font-size:20px;padding:6px 10px;gap:6px}'
        + '.ket-count{gap:10px}'
        + '.ket-qrow .dict-act-q,.ket-qrow .dict-match-title{font-size:22px}'
        + '.ket-instr{font-size:20px}'
        + '.ket-progress{height:8px;margin-bottom:14px}'
        + '.dict-quiz-layout,.tf-layout,#match-area{padding:16px;border-radius:18px}'
        + '.ket-letter{width:40px;height:40px;font-size:20px}'
        + '.ket-panel{padding:18px;border-radius:20px}'
        + '.ket-panel-hd{padding-bottom:12px;margin-bottom:16px}'
        + '.ket-panel-hd h2{font-size:26px}'
        + '.ket-panel-hd p{font-size:20px}'
        + '.dict-header-title{font-size:28px}'
        + '.dict-header-count{font-size:22px}'
        + '.dict-back-btn{width:42px;height:42px;font-size:22px}'
        + '.dict-topic-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}'
        + '.dict-act-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important}'
        + '.dict-topic-card .dict-card-name{overflow-wrap:anywhere;-webkit-hyphens:auto;hyphens:auto}'
        + '.dict-act-grid{grid-template-columns:repeat(2,1fr);gap:12px}'
        + '.dict-wp-grid{grid-template-columns:repeat(3,1fr);gap:8px}'
        + '.dict-topic-card{padding:20px 12px!important}'
        + '.dict-topic-card .dict-icon-box{width:52px!important;height:52px!important;border-radius:14px!important}'
        + '.dict-topic-card .dict-icon-box i{font-size:26px!important}'
        + '.dict-topic-card .dict-card-name{font-size:22px!important}'
        + '.dict-topic-card .dict-card-count{font-size:20px!important}'
        + '.dict-act-card{padding:24px 12px!important}'
        + '.dict-act-card .dict-icon-box{width:60px!important;height:60px!important}'
        + '.dict-act-card .dict-icon-box i{font-size:30px!important}'
        + '.dict-act-card .dict-card-name{font-size:24px!important}'
        + '.dict-wp-word{padding:8px!important}'
        + '.dict-wp-word img{width:70px!important;height:70px!important}'
        + '.dict-wp-word .wp-name{font-size:20px!important}'
        + '.dict-wp-word .wp-vi{font-size:20px!important}'
        + '.dict-wp-word .wp-check{width:24px!important;height:24px!important;top:4px!important;right:4px!important}'
        + '.dict-wp-header{font-size:28px!important}'
        + '.dict-wp-counter{font-size:22px!important}'
        + '.dict-wp-toggle{font-size:20px!important;padding:10px 16px!important}'
        + '.dict-wp-level-row{flex-wrap:wrap!important}'
        + '.dict-wp-level-label{font-size:22px!important;padding:6px 14px!important}'
        + '.dict-wp-level-count{font-size:20px!important}'
        + '.dict-wp-group-toggle{font-size:20px!important;padding:6px 12px!important}'
        + '.dict-wp-start{font-size:24px!important;padding:14px 32px!important}'
        + '.dict-wp-assign{font-size:24px!important;padding:14px 32px!important}'
        + '.dict-wp-btn-bar{position:static!important;background:none!important;padding:16px 0!important}'
        + '.dict-quiz-layout{flex-direction:column!important;gap:20px!important}'
        + '.dict-quiz-img img{max-width:200px!important;max-height:200px!important}'
        + '.dict-quiz-q{font-size:28px!important;margin-bottom:16px!important}'
        + '.dict-quiz-grid{gap:12px!important}'
        + '.dict-quiz-grid .vocab-opt{font-size:24px!important;padding:16px 12px!important;border-width:3px!important}'
        + '.match-word{font-size:24px!important;padding:14px 12px!important;min-height:60px!important;border-width:3px!important}'
        + '.match-img{padding:10px!important;min-height:60px!important;border-width:3px!important}'
        + '.match-img img{max-width:80px!important;max-height:80px!important}'
        + '.match-row{gap:10px!important}'
        + '.match-row .fa-arrows-left-right{font-size:24px!important}'
        + '#match-submit{font-size:28px!important;padding:16px 40px!important}'
        + '.anagram-letter{width:52px!important;height:52px!important;font-size:28px!important;border-width:3px!important;border-radius:14px!important}'
        + '#anagram-answer{min-height:60px!important;padding:12px!important;gap:8px!important}'
        + '.dict-anagram-input{font-size:28px!important;padding:14px 20px!important;width:100%!important}'
        + '#anagram-clear,#anagram-submit{font-size:24px!important;padding:14px 32px!important}'
        + '.dict-type-hint{font-size:28px!important;letter-spacing:6px!important}'
        + '.dict-type-input{font-size:28px!important;padding:16px 20px!important;width:100%!important}'
        + '.dict-type-submit{font-size:28px!important;padding:16px 32px!important}'
        + '.dict-match-title{font-size:24px!important}'
        + '.dict-match-title span{font-size:20px!important}'
        + 'div:has(> #fc-card){flex-direction:column!important;gap:20px!important}'
        + '#fc-inner{width:min(560px,calc(100vw - 40px))!important;height:min(560px,calc(100vw - 40px))!important}'
        + '#fc-inner img{max-width:70%!important;height:auto!important}'
        + '#dict-zoom-bar{display:none!important}'
        + 'div:has(> .team-btn){gap:10px!important}'
        + '.dict-stud{padding:8px 12px!important;font-size:20px!important;gap:8px!important;white-space:nowrap;margin-bottom:10px!important}'
        + '.dict-stud-name{overflow:hidden;text-overflow:ellipsis;min-width:0}'
        + '.dict-act-hd{flex-wrap:wrap;gap:8px!important}'
        + '.dict-act-q{font-size:24px!important;white-space:nowrap}'
        + '.tf-layout{flex-direction:column!important;gap:16px!important}'
        + '.tf-pic img,.tf-pic>div{width:min(240px,60vw)!important;height:min(240px,60vw)!important}'
        + '.tf-side{width:100%;flex:none!important}'
        + '.tf-word{font-size:40px!important;margin-bottom:16px!important}'
        + '.tf-btns{gap:12px!important}'
        + '.tf-btn{padding:16px 8px!important;font-size:28px!important;border-width:4px!important;border-radius:20px!important}'
        + '.tf-fb{margin-top:16px!important;font-size:26px!important;min-height:40px!important}'
        + '.ob-title{font-size:36px!important}'
        + '.ob-sub{font-size:24px!important;margin-bottom:20px!important}'
        + '.ob-q-layout{flex-direction:column!important;gap:12px!important}'
        + '.ob-q-team{font-size:24px!important;padding:0 48px;margin-bottom:8px!important}'
        + '.ob-q-q{font-size:28px!important;margin-bottom:12px!important}'
        + '.ob-q-pic img,.ob-q-pic>div{width:min(200px,50vw)!important;height:min(200px,50vw)!important}'
        + '#ob-options{grid-template-columns:1fr!important;gap:8px!important}'
        + '.ob-opt{font-size:24px!important;padding:10px 8px!important;border-width:3px!important}'
        + '.ob-q-pic img,.ob-q-pic>div{width:min(170px,45vw)!important;height:min(170px,45vw)!important}'
        + '.team-btn{width:calc(33% - 10px)!important;padding:16px 4px!important;border-width:4px!important;border-radius:20px!important}'
        + '.team-btn .tb-n{font-size:44px!important}'
        + '.team-btn .tb-l{font-size:20px!important}'
        + '.fc-hint{font-size:24px!important;margin-top:12px!important}'
        + '.fc-word{font-size:44px!important}'
        + '.fc-vi{font-size:28px!important;margin-bottom:12px!important}'
        + '#fc-flip{font-size:28px!important;padding:16px 24px!important}'
        + '#fc-prev,#fc-next{font-size:24px!important;padding:14px!important;border-width:3px!important}'
        + 'div:has(> #fc-flip){gap:12px!important;width:100%;max-width:none!important}'
        + '.dict-vi-card{width:100%!important;max-width:340px!important;height:auto!important;min-height:180px!important;aspect-ratio:auto!important;margin:0 auto}'
        + '.dict-vi-card .dict-vi-text{font-size:32px!important}'
        + '.match-img .dict-vi-card{min-width:84px!important;max-width:none!important;min-height:56px!important;padding:6px!important;border-width:2px!important;border-radius:14px!important}'
        + '.match-img .dict-vi-text{font-size:20px!important}'
        + '}'
        + '@media(max-width:400px){'
        + '.dict-header-title{font-size:24px}'
        + '.dict-header-left{gap:10px}'
        + '.dict-back-btn{width:36px;height:36px;font-size:20px;border-width:2px}'
        + '.dict-topic-grid{gap:10px}'
        + '.dict-topic-card{padding:16px 10px!important}'
        + '.dict-topic-card .dict-card-name{font-size:20px!important}'
        + '.dict-wp-grid{grid-template-columns:repeat(2,1fr)}'
        + '.dict-wp-header{font-size:24px!important}'
        + '.dict-wp-start{font-size:22px!important;padding:12px 24px!important}'
        + '.dict-wp-assign{font-size:22px!important;padding:12px 24px!important}'
        + '}';
    document.head.appendChild(st);
})();

function resultPopup(correct, total, onRetry, info) {
    info = info || {};
    stopTimer();
    disableDictAntiCheat();
    if (typeof exitFullscreen === 'function') exitFullscreen();
    sendVocabResult(correct, total, info);
    var timeStr = timerStr();
    if (correct > total) correct = total;
    var pct = Math.round(correct / total * 100);
    var color = themeColor();
    var emoji = pct >= 80 ? '\uD83C\uDF89' : pct >= 50 ? '\uD83D\uDC4D' : '\uD83D\uDCAA';
    var barColor = pct >= 80 ? '#22c55e' : pct >= 50 ? '#f59e0b' : '#ef4444';
    var stars = pct >= 80 ? '\u2B50\u2B50\u2B50' : pct >= 50 ? '\u2B50\u2B50' : '\u2B50';
    if (pct >= 80) playSfx('correct');
    // Landscape 4:3 card (teacher's request): score ring on the left, details on the right
    var answeredN = info.answered != null ? Math.min(info.answered, total) : total;
    var wrongN = answeredN - correct, notDone = total - answeredN;
    var passed = pct >= 90;
    var studentHtml = '';
    if (dictStudent) {
        var eng = dictStudent.englishName ? ' (' + esc(dictStudent.englishName) + ')' : '';
        studentHtml = '<div class="dr-student"><i class="fa-solid fa-user" style="color:#64748b"></i>'
            + '<span style="font-weight:700;color:#1e293b">' + esc(dictStudent.name) + eng + '</span>'
            + (dictStudent['class'] ? '<span style="color:#94a3b8">|</span><span style="color:#64748b">' + esc(dictStudent['class']) + '</span>' : '')
            + '</div>';
    }
    var rows = [
        ['fa-layer-group', 'C\u1EA5p \u0111\u1ED9', dictCurrentLevel],
        ['fa-tag', 'Topic', dictCurrentTopic],
        ['fa-puzzle-piece', 'D\u1EA1ng b\u00E0i', dictCurrentActivity]
    ].filter(function(r) { return r[2]; }).map(function(r) {
        return '<div class="dr-row"><span class="dr-k"><i class="fa-solid ' + r[0] + '" style="color:' + color + ';width:26px"></i>' + r[1] + '</span><span class="dr-v">' + esc(r[2]) + '</span></div>';
    });
    rows.push('<div class="dr-row"><span class="dr-k"><i class="fa-solid fa-check" style="color:#16a34a;width:26px"></i>\u0110\u00FAng</span><span class="dr-v" style="color:#16a34a">' + correct + '</span></div>');
    rows.push('<div class="dr-row"><span class="dr-k"><i class="fa-solid fa-xmark" style="color:#dc2626;width:26px"></i>Sai</span><span class="dr-v" style="color:#dc2626">' + wrongN + '</span></div>');
    if (notDone > 0) rows.push('<div class="dr-row"><span class="dr-k"><i class="fa-regular fa-circle" style="color:#94a3b8;width:26px"></i>Ch\u01B0a l\u00E0m</span><span class="dr-v">' + notDone + '</span></div>');
    rows.push('<div class="dr-row"><span class="dr-k"><i class="fa-solid fa-clock" style="color:#64748b;width:26px"></i>Th\u1EDDi gian</span><span class="dr-v">' + timeStr + '</span></div>');
    var R = 80, C = 2 * Math.PI * R;
    var ring = '<svg class="dr-ring" viewBox="0 0 200 200"><circle cx="100" cy="100" r="' + R + '" fill="none" stroke="#e2e8f0" stroke-width="18"/>'
        + '<circle cx="100" cy="100" r="' + R + '" fill="none" stroke="' + barColor + '" stroke-width="18" stroke-linecap="round" stroke-dasharray="' + (C * pct / 100).toFixed(1) + ' ' + C.toFixed(1) + '" transform="rotate(-90 100 100)"/>'
        + '<text x="100" y="96" text-anchor="middle" font-size="' + (pct >= 100 ? 40 : 46) + '" font-weight="800" fill="' + barColor + '">' + pct + '%</text>'
        + '<text x="100" y="132" text-anchor="middle" font-size="24" font-weight="700" fill="#475569">' + correct + ' / ' + total + '</text></svg>';
    var passHtml = '<div class="dict-result-verdict dr-verdict" style="' + (passed ? 'background:#dcfce7;color:#15803d;border:3px solid #86efac' : 'background:#ffedd5;color:#c2410c;border:3px solid #fdba74') + '">'
        + '<i class="fa-solid ' + (passed ? 'fa-circle-check' : 'fa-rotate-right') + '"></i>' + (passed ? 'You Passed' : 'Try Again') + '</div>';
    var autoHtml = info.auto ? '<div class="dr-auto"><i class="fa-solid fa-triangle-exclamation mr-2"></i>B\u00E0i b\u1ECB t\u1EF1 n\u1ED9p do vi ph\u1EA1m \u2014 m\u1EDBi l\u00E0m ' + Math.min(info.answered || 0, total) + '/' + total + ' c\u00E2u</div>' : '';
    if (!document.getElementById('dr-style')) {
        var st = document.createElement('style'); st.id = 'dr-style';
        st.textContent = '.dr-popup{width:min(960px,94vw,calc((92vh - 90px) * 4 / 3))!important;padding:0!important;overflow:hidden}'
            + '.dr-popup .swal2-html-container{margin:0!important;padding:0!important;overflow:hidden!important}'
            + '.dr-popup .swal2-actions{margin:0!important;padding:0 24px 20px!important}'
            + '.dr-card{width:100%;aspect-ratio:4/3;display:flex;flex-direction:column;text-align:left}'
            + '.dr-head{padding:14px 24px;color:white;font-size:26px;font-weight:800;display:flex;align-items:center;gap:12px}'
            + '.dr-body{flex:1;min-height:0;display:flex;gap:28px;align-items:center;padding:clamp(8px,2vh,18px) 28px}'
            + '.dr-left{flex:0 0 40%;display:flex;flex-direction:column;align-items:center;gap:clamp(4px,1vh,8px)}'
            + '.dr-ring{width:100%;max-width:280px;max-height:32vh;height:auto}'
            + '.dr-stars{font-size:clamp(28px,5vh,38px);line-height:1}'
            + '.dr-verdict{display:inline-flex;align-items:center;gap:10px;padding:6px 20px;border-radius:999px;font-size:clamp(22px,3.6vh,28px);font-weight:800;white-space:nowrap}'
            + '.dr-right{flex:1;min-width:0;max-height:100%;overflow-y:auto;display:flex;flex-direction:column;gap:6px}'
            + '.dr-student{display:flex;align-items:center;gap:10px;padding:6px 14px;background:#f8fafc;border-radius:12px;border:2px solid #e2e8f0;font-size:clamp(20px,3vh,22px);white-space:nowrap;overflow:hidden}.dr-student span{overflow:hidden;text-overflow:ellipsis}'
            + '.dr-row{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:clamp(3px,0.8vh,8px) 4px;border-bottom:1px solid #eef2f7;font-size:clamp(20px,3.1vh,24px)}'
            + '.dr-k{color:#64748b;white-space:nowrap}.dr-v{font-weight:800;color:#1e293b;text-align:right;overflow-wrap:anywhere}'
            + '.dr-auto{text-align:center;padding:6px 10px;border-radius:12px;background:#fef2f2;border:2px solid #fecaca;color:#b91c1c;font-size:20px;font-weight:700}'
            + '@media (max-width:768px){.dr-card{aspect-ratio:auto;max-height:none}.dr-body{flex-direction:column;gap:10px;padding:12px 16px}.dr-left{flex:none;width:100%}.dr-ring{max-width:170px}.dr-head{font-size:22px;padding:10px 16px}.dr-row,.dr-student{font-size:20px}.dr-verdict{font-size:24px}}';
        document.head.appendChild(st);
    }
    Swal.fire({
        html: '<div class="dr-card">'
            + '<div class="dr-head" style="background:linear-gradient(135deg,' + color + ',' + color + 'cc)"><span style="font-size:32px">' + emoji + '</span>K\u1EBFt qu\u1EA3</div>'
            + '<div class="dr-body">'
            + '<div class="dr-left">' + ring + '<div class="dr-stars">' + stars + '</div>' + passHtml + autoHtml + '</div>'
            + '<div class="dr-right">' + studentHtml + rows.join('') + '</div>'
            + '</div></div>',
        confirmButtonText: '<i class="fa-solid fa-rotate-right mr-2"></i>L\u00E0m l\u1EA1i',
        confirmButtonColor: color,
        showCancelButton: true,
        cancelButtonText: 'Quay l\u1EA1i',
        allowOutsideClick: false,
        allowEscapeKey: false,
        customClass: { popup: 'rounded-3xl dr-popup' }
    }).then(function(r) {
        if (r.isConfirmed && onRetry) {
            // "Làm lại": back to full screen like the first start (the click still allows it)
            if (typeof enterFullscreen === 'function') enterFullscreen();
            onRetry();
            return;
        }
        // Remove the finished exercise so it cannot be continued (a tab opened from a link has no page to go back to)
        if (dictContent) dictContent.innerHTML = ketBar('', { noStudent: true })
            + '<div class="ket-panel" style="text-align:center"><div style="font-size:64px;color:#22c55e"><i class="fa-solid fa-circle-check"></i></div>'
            + '<h2 style="font-size:32px;font-weight:800;color:#1e293b;margin:12px 0 8px">B\u00E0i \u0111\u00E3 n\u1ED9p</h2>'
            + '<p style="font-size:22px;color:#64748b">K\u1EBFt qu\u1EA3 \u0111\u00E3 \u0111\u01B0\u1EE3c g\u1EEDi cho gi\u00E1o vi\u00EAn. M\u1EDF l\u1EA1i link \u0111\u1EC3 l\u00E0m l\u1EA1i.</p></div>';
        window.history.back();
    });
}

var dictShowResult = resultPopup;

// progress bar helper
function progressBar(current, total, color) {
    var pct = Math.round(current / total * 100);
    return '<div class="ket-progress"><div style="width:' + pct + '%;background:' + color + '"></div></div>';
}

// ========== QUIZ ==========
function renderQuiz(words, container) {
    // Only this attempt may report a result, and only once (a closed result popup must not let the old screen finish again)
    var myRun, resultPopup = function(c, t, retry, info) { if (myRun !== dictRun) return; dictRun++; dictShowResult(c, t, retry, info); };
    var questions = shuffle(words);
    var current = 0, correct = 0, wrong = 0, answered = false;
    var color = themeColor();
    startTimer();
    myRun = dictRun;
    enableDictAntiCheat();
    window.dictAutoSubmit = function() { resultPopup(correct, questions.length, function() { renderQuiz(words, container); }, { auto: true, answered: correct + wrong }); };

    function showQ() {
        var q = questions[current];
        var others = shuffle(words.filter(function(w) { return w.w !== q.w; })).slice(0, 3);
        var options = shuffle([q].concat(others));
        answered = false;

        var longest = 0;
        options.forEach(function(o) { String(o.w).split(/[\s\/]+/).forEach(function(t) { longest = Math.max(longest, t.length); }); });
        var optFs = longest <= 8 ? 42 : longest <= 10 ? 36 : longest <= 12 ? 32 : 28;
        var optHtml = '';
        options.forEach(function(o, oi) {
            optHtml += '<button class="vocab-opt" data-word="' + esc(o.w) + '" style="word-break:normal;overflow-wrap:normal;hyphens:none;padding:28px 24px;border-radius:20px;border:3px solid #e2e8f0;background:white;font-size:' + optFs + 'px;font-weight:700;cursor:pointer;transition:all 0.2s;text-align:left;display:flex;align-items:center;gap:18px;color:#1e293b"><span class="ket-letter">' + 'ABCD'.charAt(oi) + '</span><span>' + esc(o.w).replace(/\//g, '/<wbr>') + '</span></button>';
        });

        container.innerHTML = '<div style="width:100%">'
            + studentInfoBar()
            + activityHeader('C\u00E2u ' + (current+1) + ' / ' + questions.length, correct, wrong, color)
            + progressBar(current, questions.length, color)
            + '<div class="dict-quiz-layout" style="display:flex;gap:60px;align-items:center;justify-content:center">'
            + '<div class="dict-quiz-img" style="flex-shrink:0;text-align:center">'
            + hintHtml(q, '480px')
            + '<div style="margin-top:18px">' + speakerBtn(q.w, '60px') + '</div>'
            + '</div>'
            + '<div class="dict-quiz-opts" style="flex:1;max-width:700px">'
            + '<div class="dict-quiz-q" style="font-size:42px;font-weight:700;color:#1e293b;margin-bottom:36px;text-align:center">' + (q.hint ? 'Who is this?' : (!q.img && q.vi ? 'Which phrase is it?' : 'What is this?')) + '</div>'
            + '<div class="dict-quiz-grid" style="display:grid;grid-template-columns:1fr 1fr;gap:24px">' + optHtml + '</div>'
            + '</div></div></div>';

        container.querySelectorAll('.vocab-opt').forEach(function(btn) {
            btn.onclick = function() {
                if (answered) return;
                if (window.checkAntiSpam && !window.checkAntiSpam()) return;
                answered = true;
                var isCorrect = btn.dataset.word === q.w;
                if (isCorrect) { correct++; playSfx('correct'); } else { wrong++; playSfx('wrong'); }
                btn.style.background = isCorrect ? '#dcfce7' : '#fee2e2';
                btn.style.borderColor = isCorrect ? '#22c55e' : '#ef4444';
                btn.style.color = isCorrect ? '#16a34a' : '#dc2626';
                showEffect(btn, isCorrect);
                if (!isCorrect) {
                    var correctBtn = container.querySelector('[data-word="' + CSS.escape(q.w) + '"]');
                    if (correctBtn) {
                        correctBtn.style.background = '#dcfce7'; correctBtn.style.borderColor = '#22c55e'; correctBtn.style.color = '#16a34a';
                        correctBtn.classList.add('bounce-anim');
                    }
                }
                setTimeout(function() { current++; if (current < questions.length) showQ(); else resultPopup(correct, questions.length, function() { renderQuiz(words, container); }); }, 1500);
            };
        });
    }
    showQ();
}

// ========== MATCHING UP ==========
function renderMatching(words, container) {
    // Only this attempt may report a result, and only once (a closed result popup must not let the old screen finish again)
    var myRun, resultPopup = function(c, t, retry, info) { if (myRun !== dictRun) return; dictRun++; dictShowResult(c, t, retry, info); };
    var ROUND_SIZE = 10;
    var allShuffled = shuffle(words);
    var rounds = [];
    for (var r = 0; r < allShuffled.length; r += ROUND_SIZE) {
        rounds.push(allShuffled.slice(r, r + ROUND_SIZE));
    }
    var currentRound = 0;
    var totalCorrect = 0, totalItems = allShuffled.length, answeredItems = 0;
    var color = themeColor();
    startTimer();
    myRun = dictRun;
    enableDictAntiCheat();
    window.dictAutoSubmit = function() { resultPopup(totalCorrect, totalItems, function() { renderMatching(words, container); }, { auto: true, answered: answeredItems }); };

    function renderRound() {
        var items = rounds[currentRound];
        var shuffledWords = shuffle(items.slice());
        var shuffledImgs = shuffle(items.slice());
        // No picture may start next to its own word (otherwise "Nộp bài" without matching scores points)
        if (items.length > 1) {
            for (var guard = 0; guard < 50 && shuffledImgs.some(function(im, k) { return im.w === shuffledWords[k].w; }); guard++) shuffledImgs = shuffle(items.slice());
            shuffledImgs.forEach(function(im, k) {
                if (im.w === shuffledWords[k].w) { var j = (k + 1) % shuffledImgs.length; var t = shuffledImgs[j]; shuffledImgs[j] = im; shuffledImgs[k] = t; }
            });
        }
        var selectedWord = null, selectedImg = null, swaps = 0;

        var roundLabel = rounds.length > 1
            ? ' <span style="color:#94a3b8;font-weight:600">(Round ' + (currentRound + 1) + '/' + rounds.length + ')</span>'
            : '';

        var html = '<div style="width:100%">'
            + ketBar(timerHtml())
            + '<div class="ket-qrow"><span class="dict-match-title">' + (items.every(function(x) { return !x.img && !x.hint && x.vi; }) ? 'N\u1ed1i t\u1eeb v\u1edbi ngh\u0129a' : 'N\u1ed1i t\u1eeb v\u1edbi h\u00ecnh \u1ea3nh') + roundLabel + '</span></div>';

        if (rounds.length > 1) {
            html += '<div style="display:flex;align-items:center;gap:12px;margin-bottom:18px">';
            for (var ri = 0; ri < rounds.length; ri++) {
                var active = ri === currentRound;
                var done = ri < currentRound;
                var bg = done ? '#22c55e' : (active ? color : '#e2e8f0');
                var fg = (done || active) ? 'white' : '#94a3b8';
                html += '<div style="width:48px;height:48px;border-radius:50%;background:' + bg + ';color:' + fg + ';display:flex;align-items:center;justify-content:center;font-size:24px;font-weight:700">'
                    + (done ? '<i class="fa-solid fa-check"></i>' : (ri + 1))
                    + '</div>';
                if (ri < rounds.length - 1) html += '<div style="flex:1;height:4px;background:' + (ri < currentRound ? '#22c55e' : '#e2e8f0') + ';border-radius:2px"></div>';
            }
            html += '</div>';
        }

        html += '<div id="match-area" style="display:flex;flex-direction:column;gap:24px">';
        for (var i = 0; i < items.length; i++) {
            var w = shuffledWords[i];
            var im = shuffledImgs[i];
            html += '<div class="match-row" data-idx="' + i + '" style="display:flex;align-items:center;gap:24px">'
                + '<div class="match-word" data-id="' + esc(w.w) + '" style="flex:1;padding:27px 30px;border-radius:24px;border:4px solid #e2e8f0;background:white;font-size:42px;font-weight:700;cursor:pointer;text-align:center;transition:all 0.2s;min-height:105px;display:flex;align-items:center;justify-content:center;gap:12px">' + esc(w.w) + speakerBtn(w.w, '36px') + '</div>'
                + '<div style="font-size:48px;color:#cbd5e1;flex-shrink:0"><i class="fa-solid fa-arrows-left-right"></i></div>'
                + '<div class="match-img" data-id="' + esc(im.w) + '" style="flex:1;padding:18px;border-radius:24px;border:4px solid #e2e8f0;background:white;cursor:pointer;text-align:center;transition:all 0.2s;min-height:105px;display:flex;align-items:center;justify-content:center">'
                + hintHtml(im, '150px')
                + '</div></div>';
        }
        html += '</div>'
            + '<div style="text-align:center;margin-top:42px">'
            + '<button id="match-submit" style="padding:27px 72px;border-radius:24px;border:none;background:' + color + ';color:white;font-size:42px;font-weight:700;cursor:pointer;box-shadow:0 4px 15px rgba(0,0,0,0.15)"><i class="fa-solid fa-paper-plane mr-2"></i>N\u1ed9p b\u00e0i</button>'
            + '</div></div>';
        container.innerHTML = html;

        function bindImgClicks() {
            container.querySelectorAll('.match-img').forEach(function(el) {
                el.onclick = function() {
                    container.querySelectorAll('.match-img').forEach(function(im) { im.style.borderColor = '#e2e8f0'; im.style.background = 'white'; });
                    el.style.borderColor = color; el.style.background = color + '15';
                    selectedImg = el;
                    if (selectedWord) doSwap();
                };
            });
        }

        container.querySelectorAll('.match-word').forEach(function(el) {
            el.onclick = function(e) {
                if (e.target.closest('button[title]')) return;
                container.querySelectorAll('.match-word').forEach(function(w) { w.style.borderColor = '#e2e8f0'; w.style.background = 'white'; });
                el.style.borderColor = color; el.style.background = color + '15';
                selectedWord = el;
                if (selectedImg) doSwap();
            };
        });
        bindImgClicks();

        function doSwap() {
            if (window.checkAntiSpam && !window.checkAntiSpam()) {
                [selectedWord, selectedImg].forEach(function(x) { if (x) { x.style.borderColor = '#e2e8f0'; x.style.background = 'white'; } });
                selectedWord = null; selectedImg = null; return;
            }
            var wordRow = selectedWord.closest('.match-row');
            var imgRow = selectedImg.closest('.match-row');
            if (wordRow === imgRow) {
                selectedWord.style.borderColor = '#e2e8f0'; selectedWord.style.background = 'white';
                selectedImg.style.borderColor = '#e2e8f0'; selectedImg.style.background = 'white';
                selectedWord = null; selectedImg = null;
                return;
            }
            var imgInWordRow = wordRow.querySelector('.match-img');
            var imgInImgRow = imgRow.querySelector('.match-img');
            var tempHtml = imgInWordRow.outerHTML;
            imgInWordRow.outerHTML = imgInImgRow.outerHTML;
            imgInImgRow.outerHTML = tempHtml;
            container.querySelectorAll('.match-word').forEach(function(w) { w.style.borderColor = '#e2e8f0'; w.style.background = 'white'; });
            container.querySelectorAll('.match-img').forEach(function(im) { im.style.borderColor = '#e2e8f0'; im.style.background = 'white'; });
            selectedWord = null; selectedImg = null;
            swaps++;
            bindImgClicks();
        }

        document.getElementById('match-submit').onclick = function() {
            if (swaps === 0 && !dictTeacherMode) {
                Swal.fire({ icon: 'info', title: 'Ch\u01B0a n\u1ED1i c\u1EB7p n\u00E0o', html: '<p style="font-size:20px">B\u1EA5m m\u1ED9t t\u1EEB r\u1ED3i b\u1EA5m h\u00ECnh \u0111\u00FAng \u0111\u1EC3 n\u1ED1i, sau \u0111\u00F3 m\u1EDBi n\u1ED9p b\u00E0i.</p>', confirmButtonText: 'OK', customClass: { container: 'ob-swal-container' } });
                return;
            }
            var rows = container.querySelectorAll('.match-row');
            var correctCount = 0;
            rows.forEach(function(row) {
                var wId = row.querySelector('.match-word').dataset.id;
                var iId = row.querySelector('.match-img').dataset.id;
                var ok = wId === iId;
                if (ok) correctCount++;
                row.querySelector('.match-word').style.borderColor = ok ? '#22c55e' : '#ef4444';
                row.querySelector('.match-word').style.background = ok ? '#dcfce7' : '#fee2e2';
                row.querySelector('.match-img').style.borderColor = ok ? '#22c55e' : '#ef4444';
                row.querySelector('.match-img').style.background = ok ? '#dcfce7' : '#fee2e2';
                if (ok) showConfetti(row.querySelector('.match-word'));
            });
            totalCorrect += correctCount;
            answeredItems += items.length;
            if (correctCount < items.length) playSfx('wrong'); else playSfx('correct');
            document.getElementById('match-submit').disabled = true;
            document.getElementById('match-submit').style.opacity = '0.5';
            setTimeout(function() {
                if (currentRound < rounds.length - 1) {
                    currentRound++;
                    renderRound();
                    container.scrollTop = 0;
                } else {
                    resultPopup(totalCorrect, totalItems, function() { renderMatching(words, container); });
                }
            }, 1800);
        };
    }
    renderRound();
}

// ========== ANAGRAM ==========
function renderAnagram(words, container) {
    // Only this attempt may report a result, and only once (a closed result popup must not let the old screen finish again)
    var myRun, resultPopup = function(c, t, retry, info) { if (myRun !== dictRun) return; dictRun++; dictShowResult(c, t, retry, info); };
    var questions = shuffle(words);
    var current = 0, correct = 0, wrong = 0;
    var color = themeColor();
    startTimer();
    myRun = dictRun;
    enableDictAntiCheat();
    window.dictAutoSubmit = function() { resultPopup(correct, questions.length, function() { renderAnagram(words, container); }, { auto: true, answered: correct + wrong }); };

    var answered = false;
    function showQ() {
        var q = questions[current];
        autoSpeakNew(q.w, function() { return questions[current] === q; });
        var letters = shuffle(q.w.split(''));
        answered = false;

        var letHtml = '';
        letters.forEach(function(l, i) {
            letHtml += '<div class="anagram-letter" data-idx="' + i + '" data-letter="' + esc(l) + '" draggable="true" style="width:84px;height:84px;border-radius:20px;border:4px solid ' + color + ';background:white;font-size:45px;font-weight:800;cursor:pointer;color:' + color + ';transition:all 0.15s;display:inline-flex;align-items:center;justify-content:center;user-select:none">' + esc(l) + '</div>';
        });

        container.innerHTML = '<div style="width:100%">'
            + studentInfoBar()
            + activityHeader('C\u00E2u ' + (current+1) + ' / ' + questions.length, correct, wrong, color)
            + progressBar(current, questions.length, color)
            + '<div class="dict-quiz-layout" style="display:flex;gap:60px;align-items:center;justify-content:center">'
            + '<div class="dict-quiz-img" style="flex-shrink:0;text-align:center">'
            + hintHtml(q, '450px')
            + '<div style="margin-top:18px">' + speakerBtn(q.w, '60px') + '</div>'
            + '</div>'
            + '<div class="dict-quiz-opts" style="flex:1;max-width:700px;text-align:center">'
            + '<div class="dict-quiz-q" style="font-size:42px;font-weight:700;color:#1e293b;margin-bottom:30px">S\u1EAFp x\u1EBFp c\u00E1c ch\u1EEF c\u00E1i</div>'
            + '<div id="anagram-answer" style="min-height:80px;border:4px dashed #cbd5e1;border-radius:24px;padding:16px;margin-bottom:20px;display:flex;flex-wrap:wrap;gap:10px;justify-content:center;align-items:center"></div>'
            + '<div style="margin-bottom:20px">'
            + '<input type="text" id="anagram-type-input" class="dict-anagram-input" autocomplete="off" autocapitalize="none" style="font-size:42px;font-weight:700;padding:20px 30px;border:4px solid ' + color + '60;border-radius:20px;text-align:center;width:480px;max-width:100%;outline:none;transition:border-color 0.2s" placeholder="ho\u1EB7c g\u00F5 t\u1EA1i \u0111\u00E2y...">'
            + '</div>'
            + '<div id="anagram-letters" style="display:flex;flex-wrap:wrap;gap:14px;justify-content:center;margin-bottom:36px">' + letHtml + '</div>'
            + '<div style="display:flex;gap:20px;justify-content:center">'
            + '<button id="anagram-clear" style="padding:20px 48px;border-radius:20px;border:3px solid #e2e8f0;background:white;font-size:36px;cursor:pointer;color:#64748b"><i class="fa-solid fa-eraser mr-2"></i>X\u00F3a</button>'
            + '<button id="anagram-submit" style="padding:20px 48px;border-radius:20px;border:none;background:' + color + ';color:white;font-size:36px;font-weight:700;cursor:pointer;box-shadow:0 4px 15px rgba(0,0,0,0.15)"><i class="fa-solid fa-paper-plane mr-2"></i>N\u1ED9p</button>'
            + '</div>'
            + '<div id="anagram-feedback" style="margin-top:30px;font-size:42px;font-weight:700;min-height:66px"></div>'
            + '</div></div></div>';

        var answerDiv = document.getElementById('anagram-answer');
        var lettersDiv = document.getElementById('anagram-letters');
        var feedback = document.getElementById('anagram-feedback');
        var picked = [];
        var wrongThisQ = false, tries = 0;
        function nextQ() { current++; if (current < questions.length) showQ(); else resultPopup(correct, questions.length, function() { renderAnagram(words, container); }); }
        function wrongTry() {   // returns true when the drill took over
            tries++;
            if (!wrongThisQ) { wrong++; wrongThisQ = true; }
            if (tries < 2) return false;
            answered = true;
            retypeDrill(container.querySelector('.dict-quiz-opts'), q.w, color, nextQ);
            return true;
        }

        lettersDiv.querySelectorAll('.anagram-letter').forEach(function(el) {
            el.onclick = function() {
                if (el.classList.contains('used')) return;
                el.classList.add('used'); el.style.opacity = '0.3';
                picked.push({ letter: el.dataset.letter, el: el });
                renderAns();
            };
            el.ondragstart = function(e) {
                if (el.classList.contains('used')) { e.preventDefault(); return; }
                e.dataTransfer.setData('text/plain', el.dataset.idx);
            };
        });
        answerDiv.ondragover = function(e) { e.preventDefault(); };
        answerDiv.ondrop = function(e) {
            e.preventDefault();
            var idx = e.dataTransfer.getData('text/plain');
            var el = lettersDiv.querySelector('[data-idx="' + idx + '"]');
            if (el && !el.classList.contains('used')) {
                el.classList.add('used'); el.style.opacity = '0.3';
                picked.push({ letter: el.dataset.letter, el: el });
                renderAns();
            }
        };

        function renderAns() {
            answerDiv.innerHTML = picked.map(function(p) {
                return '<span style="width:78px;height:78px;border-radius:18px;background:' + color + '20;display:inline-flex;align-items:center;justify-content:center;font-size:45px;font-weight:800;color:' + color + '">' + p.letter + '</span>';
            }).join('');
        }

        document.getElementById('anagram-clear').onclick = function() {
            picked.forEach(function(p) { p.el.classList.remove('used'); p.el.style.opacity = '1'; });
            picked.length = 0; answerDiv.innerHTML = ''; feedback.innerHTML = '';
            answerDiv.style.borderColor = '#cbd5e1'; answerDiv.style.background = '';
            typeInput.value = ''; typeInput.style.borderColor = color + '60'; typeInput.style.background = '';
        };

        var typeInput = document.getElementById('anagram-type-input');
        typeInput.addEventListener('focus', function() { typeInput.style.borderColor = color; });
        typeInput.addEventListener('blur', function() { typeInput.style.borderColor = color + '60'; });
        typeInput.addEventListener('keydown', function(e) {
            if (e.key === 'Enter') document.getElementById('anagram-submit').click();
        });

        function doSubmit() {
            if (answered) return;
            if (window.checkAntiSpam && !window.checkAntiSpam()) return;
            var typed = normAns(typeInput.value);
            if (typed) {
                if (typed === normAns(q.w)) {
                    answered = true;
                    if (!wrongThisQ) correct++;
                    playSfx('correct'); speak(q.w);
                    typeInput.style.borderColor = '#22c55e'; typeInput.style.background = '#dcfce7';
                    showConfetti(typeInput);
                    feedback.innerHTML = '<span style="color:#22c55e"><i class="fa-solid fa-check-circle mr-2"></i>\u0110\u00FAng r\u1ED3i!</span>';
                    setTimeout(function() { current++; if (current < questions.length) showQ(); else resultPopup(correct, questions.length, function() { renderAnagram(words, container); }); }, 1300);
                } else {
                    playSfx('wrong'); showEffect(typeInput, false);
                    if (wrongTry()) return;
                    typeInput.style.borderColor = '#ef4444'; typeInput.style.background = '#fee2e2';
                    feedback.innerHTML = '<span style="color:#ef4444"><i class="fa-solid fa-times-circle mr-2"></i>Sai! Th\u1EED l\u1EA1i (c\u00F2n 1 l\u1EA7n)</span>';
                    typeInput.value = '';
                    typeInput.focus();
                    setTimeout(function() { typeInput.style.borderColor = color + '60'; typeInput.style.background = ''; feedback.innerHTML = ''; }, 1500);
                }
                return;
            }
            var word = picked.map(function(p) { return p.letter; }).join('');
            if (word.length !== q.w.length) return;
            answered = true;
            var isCorrect = normAns(word) === normAns(q.w);
            if (isCorrect) {
                if (!wrongThisQ) correct++;
                playSfx('correct'); speak(q.w);
                answerDiv.style.borderColor = '#22c55e'; answerDiv.style.background = '#dcfce7';
                showConfetti(answerDiv);
                feedback.innerHTML = '<span style="color:#22c55e"><i class="fa-solid fa-check-circle mr-2"></i>\u0110\u00FAng r\u1ED3i!</span>';
                setTimeout(function() { current++; if (current < questions.length) showQ(); else resultPopup(correct, questions.length, function() { renderAnagram(words, container); }); }, 1300);
            } else {
                playSfx('wrong'); showEffect(answerDiv, false);
                answerDiv.style.borderColor = '#ef4444'; answerDiv.style.background = '#fee2e2';
                if (tries + 1 >= 2) { feedback.innerHTML = ''; setTimeout(function() { wrongTry(); }, 700); return; }
                wrongTry();
                feedback.innerHTML = '<span style="color:#ef4444"><i class="fa-solid fa-times-circle mr-2"></i>Sai! Th\u1EED l\u1EA1i (c\u00F2n 1 l\u1EA7n)</span>';
                setTimeout(function() {
                    answered = false;
                    picked.forEach(function(p) { p.el.classList.remove('used'); p.el.style.opacity = '1'; });
                    picked.length = 0; answerDiv.innerHTML = '';
                    answerDiv.style.borderColor = '#cbd5e1'; answerDiv.style.background = '';
                    feedback.innerHTML = '';
                }, 1500);
            }
        }
        document.getElementById('anagram-submit').onclick = doSubmit;
    }
    showQ();
}

// Type the Answer / Anagram / Irregular Verbs: read each new word aloud when it appears
// (a short delay so the previous "right answer" reading is not cut off), only if it is still on screen
function autoSpeakNew(word, stillHere) {
    setTimeout(function() { if (stillHere()) speak(word); }, 450);
}

// After the 2nd wrong try (Type the Answer, Anagram): show the right word and make the student
// type it correctly 3 times before the next question. The question stays counted as wrong.
function retypeDrill(box, word, color, onDone) {
    var need = 3, done = 0, finished = false;
    box.innerHTML = '<div class="dict-quiz-q" style="font-size:36px;font-weight:700;color:#1e293b;margin-bottom:10px">\u0110\u00E1p \u00E1n \u0111\u00FAng: <span style="color:#16a34a">' + esc(word) + '</span></div>'
        + '<div class="drill-sub" style="font-size:28px;color:#64748b;margin-bottom:18px">Vi\u1EBFt l\u1EA1i t\u1EEB \u0111\u00FAng <b>3 l\u1EA7n</b> \u0111\u1EC3 sang c\u00E2u ti\u1EBFp theo</div>'
        + '<div id="drill-dots" style="display:flex;gap:14px;justify-content:center;margin-bottom:20px"></div>'
        + '<div style="display:flex;gap:16px;justify-content:center;align-items:center;flex-wrap:wrap">'
        + '<input type="text" id="drill-input" class="dict-type-input" autocomplete="off" autocapitalize="none" spellcheck="false" style="font-size:42px;font-weight:700;padding:24px 32px;border:4px solid #f59e0b;background:#fffbeb;border-radius:24px;text-align:center;width:min(480px,100%);outline:none">'
        + '<button id="drill-check" class="dict-type-submit" style="padding:24px 40px;border-radius:24px;border:none;background:' + color + ';color:white;font-size:40px;font-weight:700;cursor:pointer"><i class="fa-solid fa-paper-plane"></i></button>'
        + '</div>'
        + '<div id="drill-feedback" style="margin-top:20px;font-size:32px;font-weight:700;min-height:46px"></div>';
    var input = document.getElementById('drill-input'), fb = document.getElementById('drill-feedback'), dots = document.getElementById('drill-dots');
    function paintDots() {
        var h = '';
        for (var i = 0; i < need; i++) h += '<span style="width:44px;height:44px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:24px;font-weight:800;'
            + (i < done ? 'background:#22c55e;color:white' : 'background:#e2e8f0;color:#94a3b8') + '">' + (i < done ? '<i class="fa-solid fa-check"></i>' : (i + 1)) + '</span>';
        dots.innerHTML = h;
    }
    paintDots();
    input.addEventListener('paste', function(e) { e.preventDefault(); });   // type it, don't paste it
    function check() {
        if (finished) return;
        var v = normAns(input.value);
        if (!v) return;
        if (v === normAns(word)) {
            done++; paintDots(); playSfx('correct'); speak(word);
            input.value = '';
            if (done >= need) {
                finished = true; input.disabled = true;
                fb.innerHTML = '<span style="color:#22c55e"><i class="fa-solid fa-check-circle mr-2"></i>T\u1ED1t l\u1EAFm! Sang c\u00E2u ti\u1EBFp theo\u2026</span>';
                setTimeout(onDone, 900);
                return;
            }
            fb.innerHTML = '<span style="color:#22c55e">\u0110\u00FAng (' + done + '/' + need + ')</span>';
        } else {
            playSfx('wrong'); showEffect(input, false);
            input.value = '';
            fb.innerHTML = '<span style="color:#ef4444">Ch\u01B0a \u0111\u00FAng. Vi\u1EBFt l\u1EA1i: <strong>' + esc(word) + '</strong></span>';
        }
        input.focus();
    }
    document.getElementById('drill-check').onclick = check;
    input.onkeydown = function(e) { if (e.key === 'Enter') check(); };
    input.focus();
}

// ========== IRREGULAR VERBS: V1 + meaning shown, write V2 and V3 (Type the Answer / Anagram) ==========
// Two answer boxes side by side. Type mode: first letter + gaps as a hint. Anagram mode: the letters of
// each form as tiles (tap to add, or type). Every listed form counts (was / were, dreamt / dreamed).
// 1st wrong try: try again; 2nd wrong try: show both forms and write them 3 times. Any wrong try = wrong.
function renderVerbForms(words, container, mode) {
    var myRun, resultPopup = function(c, t, retry, info) { if (myRun !== dictRun) return; dictRun++; dictShowResult(c, t, retry, info); };
    var questions = shuffle(words);
    var current = 0, correct = 0, wrong = 0;
    var color = themeColor();
    var again = function() { renderVerbForms(words, container, mode); };
    startTimer();
    myRun = dictRun;
    enableDictAntiCheat();
    window.dictAutoSubmit = function() { resultPopup(correct, questions.length, again, { auto: true, answered: correct + wrong }); };
    var sayOf = function(q) { return q.say || (q.v2.join(' or ') + ', ' + q.v3.join(' or ')); };
    var okIn = function(v, list) { v = normAns(v); return !!v && list.some(function(a) { return normAns(a) === v; }); };

    function showQ() {
        var q = questions[current];
        autoSpeakNew(q.w, function() { return questions[current] === q; });
        var tries = 0, answered = false;
        var col = function(key, label, forms) {
            var target = forms[0];
            var hint = mode === 'type'
                ? '<div class="verb-hint" style="font-size:34px;color:#94a3b8;letter-spacing:7px;font-weight:700;margin-bottom:10px">' + esc(target[0] + '_'.repeat(target.length - 1)) + '</div>'
                : '<div class="verb-tiles" data-for="' + key + '" style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-bottom:12px">'
                    + shuffle(target.split('')).map(function(l, i) { return '<button type="button" class="verb-tile" data-for="' + key + '" data-i="' + i + '" data-l="' + esc(l) + '" style="width:58px;height:58px;border-radius:14px;border:3px solid ' + color + ';background:white;font-size:30px;font-weight:800;color:' + color + ';cursor:pointer">' + esc(l) + '</button>'; }).join('')
                  + '</div>';
            return '<div class="verb-col" style="flex:1 1 0;min-width:0;display:flex;flex-direction:column;align-items:stretch">'
                + '<div class="verb-label" style="font-size:24px;font-weight:800;color:#475569;margin-bottom:10px">' + label + '</div>'
                + hint
                + '<input type="text" id="verb-' + key + '" class="dict-type-input verb-input" autocomplete="off" autocapitalize="none" spellcheck="false" style="font-size:36px;font-weight:700;padding:18px 14px;border:4px solid #e2e8f0;border-radius:20px;text-align:center;width:100%;box-sizing:border-box;outline:none">'
                + '</div>';
        };
        container.innerHTML = '<div style="width:100%">'
            + activityHeader('C\u00E2u ' + (current + 1) + ' / ' + questions.length, correct, wrong, color)
            + progressBar(current, questions.length, color)
            + '<div class="dict-quiz-layout verb-layout" style="display:flex;gap:48px;align-items:center;justify-content:center">'
            + '<div class="verb-card" style="flex:0 0 auto;width:min(380px,100%);box-sizing:border-box;text-align:center;padding:32px 24px;border-radius:28px;background:#f0fdf4;border:4px solid #86efac">'
            + '<div style="font-size:22px;font-weight:700;color:#16a34a;text-transform:uppercase;letter-spacing:1px">\u0110\u1ed9ng t\u1eeb (V1)</div>'
            + '<div class="verb-v1" style="font-size:64px;font-weight:800;color:#14532d;margin:6px 0 10px">' + esc(q.w) + '</div>'
            + '<div class="verb-vi" style="font-size:28px;font-weight:600;color:#166534;line-height:1.3">' + esc(q.vi) + '</div>'
            + '<div style="margin-top:16px">' + speakerBtn(sayOf(q), '56px') + '</div>'
            + '<div style="font-size:20px;color:#64748b">Nghe V2 v\u00e0 V3</div>'
            + '</div>'
            + '<div class="dict-quiz-opts" style="flex:1;max-width:760px;text-align:center">'
            + '<div class="dict-quiz-q" style="font-size:36px;font-weight:700;color:#1e293b;margin-bottom:22px">' + (mode === 'type' ? 'Vi\u1ebft V2 v\u00e0 V3' : 'S\u1eafp x\u1ebfp ch\u1eef c\u00e1i th\u00e0nh V2 v\u00e0 V3') + '</div>'
            + '<div class="verb-cols" style="display:flex;gap:18px;align-items:flex-start">'
            + col('v2', 'Past tense (V2)', q.v2) + col('v3', 'Past participle (V3)', q.v3)
            + '</div>'
            + '<div style="display:flex;gap:16px;justify-content:center;margin-top:22px">'
            + (mode === 'anagram' ? '<button type="button" id="verb-clear" style="padding:16px 32px;border-radius:20px;border:3px solid #e2e8f0;background:white;font-size:28px;cursor:pointer;color:#64748b"><i class="fa-solid fa-eraser mr-2"></i>X\u00f3a</button>' : '')
            + '<button type="button" id="verb-check" class="dict-type-submit" style="padding:16px 40px;border-radius:20px;border:none;background:' + color + ';color:white;font-size:30px;font-weight:700;cursor:pointer"><i class="fa-solid fa-paper-plane mr-2"></i>N\u1ed9p</button>'
            + '</div>'
            + '<div id="verb-feedback" style="margin-top:18px;font-size:30px;font-weight:700;min-height:44px"></div>'
            + '</div></div></div>';

        var in2 = document.getElementById('verb-v2'), in3 = document.getElementById('verb-v3');
        var fb = document.getElementById('verb-feedback');
        var inputs = { v2: in2, v3: in3 };
        container.querySelectorAll('.verb-tile').forEach(function(t) {
            t.onclick = function() {
                if (answered || t.disabled) return;
                inputs[t.dataset.for].value += t.dataset.l;
                t.disabled = true; t.style.opacity = '0.3';
            };
        });
        var resetTiles = function() { container.querySelectorAll('.verb-tile').forEach(function(t) { t.disabled = false; t.style.opacity = '1'; }); };
        var clr = document.getElementById('verb-clear');
        if (clr) clr.onclick = function() { if (answered) return; in2.value = ''; in3.value = ''; resetTiles(); in2.focus(); };
        var mark = function(el, ok) { el.style.borderColor = ok ? '#22c55e' : '#ef4444'; el.style.background = ok ? '#dcfce7' : '#fee2e2'; };
        function next() { current++; if (current < questions.length) showQ(); else resultPopup(correct, questions.length, again); }
        function check() {
            if (answered) return;
            if (normAns(in2.value) && normAns(in3.value) && window.checkAntiSpam && !window.checkAntiSpam()) return;
            if (!normAns(in2.value) || !normAns(in3.value)) { fb.innerHTML = '<span style="color:#f59e0b">\u0110i\u1ec1n c\u1ea3 V2 v\u00e0 V3</span>'; (normAns(in2.value) ? in3 : in2).focus(); return; }
            var ok2 = okIn(in2.value, q.v2), ok3 = okIn(in3.value, q.v3);
            mark(in2, ok2); mark(in3, ok3);
            if (ok2 && ok3) {
                answered = true;
                if (tries === 0) correct++;   // right after a wrong try still counts as wrong
                playSfx('correct'); speak(sayOf(q)); showConfetti(in3);
                fb.innerHTML = '<span style="color:#22c55e"><i class="fa-solid fa-check-circle mr-2"></i>Ch\u00EDnh x\u00E1c!</span>';
                setTimeout(next, 1500);
                return;
            }
            tries++;
            if (tries === 1) wrong++;
            playSfx('wrong'); showEffect(ok2 ? in3 : in2, false);
            if (tries < 2) {
                fb.innerHTML = '<span style="color:#ef4444"><i class="fa-solid fa-times-circle mr-2"></i>Sai! Th\u1EED l\u1EA1i (c\u00F2n 1 l\u1EA7n)</span>';
                setTimeout(function() {
                    if (!ok2) { in2.value = ''; in2.style.borderColor = '#e2e8f0'; in2.style.background = ''; }
                    if (!ok3) { in3.value = ''; in3.style.borderColor = '#e2e8f0'; in3.style.background = ''; }
                    if (mode === 'anagram') {   // give back the tiles of the boxes that were cleared
                        container.querySelectorAll('.verb-tile').forEach(function(t) { if ((t.dataset.for === 'v2' && !ok2) || (t.dataset.for === 'v3' && !ok3)) { t.disabled = false; t.style.opacity = '1'; } });
                    }
                    (!ok2 ? in2 : in3).focus();
                }, 900);
                return;
            }
            answered = true;   // 2nd wrong try: show both forms, write them 3 times
            verbDrill(container.querySelector('.dict-quiz-opts'), q, color, sayOf(q), next);
        }
        document.getElementById('verb-check').onclick = check;
        in2.onkeydown = function(e) { if (e.key === 'Enter') { if (!normAns(in3.value)) in3.focus(); else check(); } };
        in3.onkeydown = function(e) { if (e.key === 'Enter') check(); };
        in2.focus();
    }
    showQ();
}

// Write both forms correctly 3 times (after 2 wrong tries on an irregular verb)
function verbDrill(box, q, color, say, onDone) {
    var need = 3, done = 0, finished = false;
    var okIn = function(v, list) { v = normAns(v); return !!v && list.some(function(a) { return normAns(a) === v; }); };
    box.innerHTML = '<div class="dict-quiz-q" style="font-size:32px;font-weight:700;color:#1e293b;margin-bottom:8px">\u0110\u00e1p \u00e1n \u0111\u00fang: <span style="color:#16a34a">' + esc(q.v2.join(' / ')) + '</span> \u00b7 <span style="color:#16a34a">' + esc(q.v3.join(' / ')) + '</span></div>'
        + '<div class="drill-sub" style="font-size:26px;color:#64748b;margin-bottom:16px">Vi\u1ebft l\u1ea1i V2 v\u00e0 V3 \u0111\u00fang <b>3 l\u1ea7n</b> \u0111\u1ec3 sang c\u00e2u ti\u1ebfp theo</div>'
        + '<div id="drill-dots" style="display:flex;gap:14px;justify-content:center;margin-bottom:18px"></div>'
        + '<div class="verb-cols" style="display:flex;gap:18px">'
        + '<div class="verb-col" style="flex:1 1 0;min-width:0"><div class="verb-label" style="font-size:24px;font-weight:800;color:#475569;margin-bottom:8px">Past tense (V2)</div><input type="text" id="drill-v2" class="dict-type-input verb-input" autocomplete="off" autocapitalize="none" spellcheck="false" style="font-size:36px;font-weight:700;padding:18px 14px;border:4px solid #f59e0b;background:#fffbeb;border-radius:20px;text-align:center;width:100%;box-sizing:border-box;outline:none"></div>'
        + '<div class="verb-col" style="flex:1 1 0;min-width:0"><div class="verb-label" style="font-size:24px;font-weight:800;color:#475569;margin-bottom:8px">Past participle (V3)</div><input type="text" id="drill-v3" class="dict-type-input verb-input" autocomplete="off" autocapitalize="none" spellcheck="false" style="font-size:36px;font-weight:700;padding:18px 14px;border:4px solid #f59e0b;background:#fffbeb;border-radius:20px;text-align:center;width:100%;box-sizing:border-box;outline:none"></div>'
        + '</div>'
        + '<div style="margin-top:20px"><button type="button" id="drill-check" class="dict-type-submit" style="padding:16px 40px;border-radius:20px;border:none;background:' + color + ';color:white;font-size:30px;font-weight:700;cursor:pointer"><i class="fa-solid fa-paper-plane"></i></button></div>'
        + '<div id="drill-feedback" style="margin-top:18px;font-size:30px;font-weight:700;min-height:44px"></div>';
    var a = document.getElementById('drill-v2'), b = document.getElementById('drill-v3');
    var fb = document.getElementById('drill-feedback'), dots = document.getElementById('drill-dots');
    function paint() {
        var h = '';
        for (var i = 0; i < need; i++) h += '<span style="width:44px;height:44px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:24px;font-weight:800;'
            + (i < done ? 'background:#22c55e;color:white' : 'background:#e2e8f0;color:#94a3b8') + '">' + (i < done ? '<i class="fa-solid fa-check"></i>' : (i + 1)) + '</span>';
        dots.innerHTML = h;
    }
    paint();
    [a, b].forEach(function(el) { el.addEventListener('paste', function(e) { e.preventDefault(); }); });
    speak(say);
    function check() {
        if (finished) return;
        if (!normAns(a.value) || !normAns(b.value)) { (normAns(a.value) ? b : a).focus(); return; }
        if (okIn(a.value, q.v2) && okIn(b.value, q.v3)) {
            done++; paint(); playSfx('correct'); speak(say);
            a.value = ''; b.value = '';
            if (done >= need) {
                finished = true; a.disabled = b.disabled = true;
                fb.innerHTML = '<span style="color:#22c55e"><i class="fa-solid fa-check-circle mr-2"></i>T\u1ed1t l\u1eafm! Sang c\u00e2u ti\u1ebfp theo\u2026</span>';
                setTimeout(onDone, 900);
                return;
            }
            fb.innerHTML = '<span style="color:#22c55e">\u0110\u00fang (' + done + '/' + need + ')</span>';
        } else {
            playSfx('wrong'); showEffect(okIn(a.value, q.v2) ? b : a, false);
            a.value = ''; b.value = '';
            fb.innerHTML = '<span style="color:#ef4444">Ch\u01b0a \u0111\u00fang. Vi\u1ebft l\u1ea1i: <strong>' + esc(q.v2[0]) + '</strong> \u00b7 <strong>' + esc(q.v3[0]) + '</strong></span>';
        }
        a.focus();
    }
    document.getElementById('drill-check').onclick = check;
    a.onkeydown = function(e) { if (e.key === 'Enter') { if (!normAns(b.value)) b.focus(); else check(); } };
    b.onkeydown = function(e) { if (e.key === 'Enter') check(); };
    a.focus();
}

// ========== TYPE THE ANSWER ==========
function renderTypeAnswer(words, container) {
    // Only this attempt may report a result, and only once (a closed result popup must not let the old screen finish again)
    var myRun, resultPopup = function(c, t, retry, info) { if (myRun !== dictRun) return; dictRun++; dictShowResult(c, t, retry, info); };
    var questions = shuffle(words);
    var current = 0, correct = 0, wrong = 0;
    var color = themeColor();
    var tries = 0;
    var answered = false;
    startTimer();
    myRun = dictRun;
    enableDictAntiCheat();
    window.dictAutoSubmit = function() { resultPopup(correct, questions.length, function() { renderTypeAnswer(words, container); }, { auto: true, answered: correct + wrong }); };

    function showQ() {
        var q = questions[current];
        autoSpeakNew(q.w, function() { return questions[current] === q; });
        var hint = q.w[0] + '_'.repeat(q.w.length - 1);
        tries = 0;
        answered = false;

        container.innerHTML = '<div style="width:100%">'
            + studentInfoBar()
            + activityHeader('C\u00E2u ' + (current+1) + ' / ' + questions.length, correct, wrong, color)
            + progressBar(current, questions.length, color)
            + '<div class="dict-quiz-layout" style="display:flex;gap:60px;align-items:center;justify-content:center">'
            + '<div class="dict-quiz-img" style="flex-shrink:0;text-align:center">'
            + hintHtml(q, '480px')
            + '<div style="margin-top:18px">' + speakerBtn(q.w, '60px') + '</div>'
            + '</div>'
            + '<div class="dict-quiz-opts" style="flex:1;max-width:700px;text-align:center">'
            + '<div class="dict-type-hint" style="font-size:40px;color:#94a3b8;margin-bottom:28px;letter-spacing:9px;font-weight:700">' + esc(hint) + '</div>'
            + '<div style="display:flex;gap:16px;justify-content:center;align-items:center;flex-wrap:wrap">'
            + '<input type="text" id="type-input" class="dict-type-input" autocomplete="off" autocapitalize="none" style="font-size:45px;font-weight:700;padding:27px 36px;border:4px solid #e2e8f0;border-radius:24px;text-align:center;width:480px;max-width:100%;outline:none;transition:border-color 0.2s" placeholder="">'
            + '<button id="type-check" class="dict-type-submit" style="padding:27px 48px;border-radius:24px;border:none;background:' + color + ';color:white;font-size:42px;font-weight:700;cursor:pointer;box-shadow:0 4px 15px rgba(0,0,0,0.15)"><i class="fa-solid fa-paper-plane"></i></button>'
            + '</div>'
            + '<div id="type-feedback" style="margin-top:24px;font-size:36px;font-weight:700;min-height:50px"></div>'
            + '</div></div></div>';

        var input = document.getElementById('type-input');
        var feedback = document.getElementById('type-feedback');
        input.focus();

        function next() { current++; if (current < questions.length) showQ(); else resultPopup(correct, questions.length, function() { renderTypeAnswer(words, container); }); }
        function checkAnswer() {
            if (answered) return;
            if (window.checkAntiSpam && !window.checkAntiSpam()) return;
            var ans = normAns(input.value);
            if (!ans) return;
            if (ans === normAns(q.w)) {
                answered = true;
                if (tries === 0) correct++;          // right after a wrong try still counts as wrong
                playSfx('correct'); speak(q.w);
                showEffect(input, true);
                input.style.borderColor = '#22c55e'; input.style.background = '#dcfce7';
                feedback.innerHTML = '<span style="color:#22c55e"><i class="fa-solid fa-check-circle mr-2"></i>Ch\u00EDnh x\u00E1c!</span>';
                setTimeout(next, 1300);
                return;
            }
            tries++;
            if (tries === 1) wrong++;
            playSfx('wrong'); showEffect(input, false);
            if (tries < 2) {
                input.style.borderColor = '#ef4444'; input.style.background = '#fee2e2';
                feedback.innerHTML = '<span style="color:#ef4444"><i class="fa-solid fa-times-circle mr-2"></i>Sai! Th\u1EED l\u1EA1i (c\u00F2n 1 l\u1EA7n)</span>';
                input.value = ''; input.focus();
                setTimeout(function() { input.style.borderColor = '#e2e8f0'; input.style.background = ''; }, 1200);
                return;
            }
            answered = true;   // 2nd wrong try: show the word, type it 3 times
            retypeDrill(container.querySelector('.dict-quiz-opts'), q.w, color, next);
        }
        document.getElementById('type-check').onclick = checkAnswer;
        input.onkeydown = function(e) { if (e.key === 'Enter') checkAnswer(); };
    }
    showQ();
}

// ========== TRUE / FALSE ==========
function renderTrueFalse(words, container) {
    // Only this attempt may report a result, and only once (a closed result popup must not let the old screen finish again)
    var myRun, resultPopup = function(c, t, retry, info) { if (myRun !== dictRun) return; dictRun++; dictShowResult(c, t, retry, info); };
    var questions = shuffle(words).map(function(q) {
        if (Math.random() > 0.4) return { img: q.img, vi: q.vi, hint: q.hint, shownWord: q.w, correct: true, actualWord: q.w };
        var wrongW = shuffle(words.filter(function(w) { return w.w !== q.w; }))[0];
        return { img: q.img, vi: q.vi, hint: q.hint, shownWord: wrongW.w, correct: false, actualWord: q.w };
    });
    var current = 0, correct = 0, wrong = 0;
    var color = themeColor();
    startTimer();
    myRun = dictRun;
    enableDictAntiCheat();
    window.dictAutoSubmit = function() { resultPopup(correct, questions.length, function() { renderTrueFalse(words, container); }, { auto: true, answered: correct + wrong }); };

    function showQ() {
        var q = questions[current];
        container.innerHTML = '<div style="width:100%">'
            + studentInfoBar()
            + activityHeader('C\u00E2u ' + (current+1) + ' / ' + questions.length, correct, wrong, color)
            + progressBar(current, questions.length, color)
            + '<div class="tf-layout" style="display:flex;gap:60px;align-items:center;justify-content:center">'
            + '<div class="tf-pic" style="flex-shrink:0;text-align:center">'
            + hintHtml(q, '480px')
            + '</div>'
            + '<div class="tf-side" style="flex:1;max-width:700px;text-align:center">'
            + '<div class="tf-word" style="font-size:60px;font-weight:800;color:#1e293b;margin-bottom:48px">' + esc(q.shownWord) + speakerBtn(q.shownWord, '48px') + '</div>'
            + '<div class="tf-btns" style="display:flex;gap:30px;justify-content:center">'
            + '<button class="tf-btn" data-answer="true" style="flex:1;max-width:390px;padding:36px;border-radius:28px;border:5px solid #22c55e;background:#f0fdf4;font-size:48px;font-weight:800;cursor:pointer;color:#16a34a;transition:all 0.2s"><i class="fa-solid fa-check mr-2"></i>TRUE</button>'
            + '<button class="tf-btn" data-answer="false" style="flex:1;max-width:390px;padding:36px;border-radius:28px;border:5px solid #ef4444;background:#fef2f2;font-size:48px;font-weight:800;cursor:pointer;color:#dc2626;transition:all 0.2s"><i class="fa-solid fa-xmark mr-2"></i>FALSE</button>'
            + '</div>'
            + '<div id="tf-feedback" class="tf-fb" style="margin-top:40px;font-size:42px;font-weight:700;min-height:66px"></div>'
            + '</div></div></div>';

        var done = false;
        container.querySelectorAll('.tf-btn').forEach(function(btn) {
            btn.onclick = function() {
                if (done) return;
                if (window.checkAntiSpam && !window.checkAntiSpam()) return;
                done = true;
                var userAnswer = btn.dataset.answer === 'true';
                var isCorrect = userAnswer === q.correct;
                if (isCorrect) { correct++; playSfx('correct'); } else { wrong++; playSfx('wrong'); }
                showEffect(btn, isCorrect);
                var feedback = document.getElementById('tf-feedback');
                if (isCorrect) {
                    feedback.innerHTML = '<span style="color:#22c55e"><i class="fa-solid fa-check-circle mr-2"></i>\u0110\u00FAng r\u1ED3i!</span>';
                } else {
                    feedback.innerHTML = '<span style="color:#ef4444"><i class="fa-solid fa-times-circle mr-2"></i>Sai! \u0110\u00E2y l\u00E0 <strong>' + esc(q.actualWord) + '</strong></span>';
                }
                setTimeout(function() { current++; if (current < questions.length) showQ(); else resultPopup(correct, questions.length, function() { renderTrueFalse(words, container); }); }, 1500);
            };
        });
    }
    showQ();
}

// ========== OPEN THE BOX ==========
function renderOpenBox(words, container) {
    var color = themeColor();
    var totalBoxes = words.length;
    var boxWords = shuffle(words);
    startTimer();
    enableDictAntiCheat();

    function setupTeams() {
        var btns = '';
        [2,3,4].forEach(function(n) {
            btns += '<button class="team-btn" data-teams="' + n + '" style="width:240px;padding:42px;border-radius:32px;border:5px solid ' + color + ';background:white;cursor:pointer;transition:all 0.2s">'
                + '<div class="tb-n" style="font-size:72px;font-weight:800;color:' + color + '">' + n + '</div>'
                + '<div class="tb-l" style="font-size:39px;color:#64748b;font-weight:600">' + n + ' \u0111\u1ED9i</div></button>';
        });
        container.innerHTML = '<div style="width:100%;text-align:center">'
            + ketBar(timerHtml())
            + '<div class="ob-title" style="font-size:60px;font-weight:800;color:#1e293b;margin-bottom:18px"><i class="fa-solid fa-box-open mr-3" style="color:' + color + '"></i>Open the Box</div>'
            + '<div class="ob-sub" style="font-size:39px;color:#64748b;margin-bottom:48px">Ch\u1ECDn s\u1ED1 \u0111\u1ED9i ch\u01A1i</div>'
            + '<div style="display:flex;gap:27px;justify-content:center;flex-wrap:wrap">' + btns + '</div></div>';
        container.querySelectorAll('.team-btn').forEach(function(btn) {
            btn.onmouseenter = function() { btn.style.background = color + '15'; btn.style.transform = 'scale(1.05)'; };
            btn.onmouseleave = function() { btn.style.background = 'white'; btn.style.transform = ''; };
            btn.onclick = function() { startGame(parseInt(btn.dataset.teams)); };
        });
    }

    function startGame(teamCount) {
        var teamColors = ['#3b82f6','#ef4444','#22c55e','#f59e0b'];
        var teamNamesArr = ['\u0110\u1ED9i 1','\u0110\u1ED9i 2','\u0110\u1ED9i 3','\u0110\u1ED9i 4'].slice(0, teamCount);
        var scores = new Array(teamCount).fill(0);
        var currentTeam = 0, opened = 0;
        var points = [];
        for (var p = 0; p < totalBoxes; p++) points.push([100,200,300,400,500][Math.floor(Math.random() * 5)]);
        var boxOpened = new Array(totalBoxes).fill(false);

        var overlay = document.createElement('div');
        overlay.id = 'ob-fullscreen';
        overlay.style.cssText = 'position:fixed;top:0;left:0;background:#f1f5f9;z-index:999;display:flex;flex-direction:column;padding:2cm;box-sizing:border-box;overflow:auto';
        overlay.style.zoom = String(dictZoom);
        overlay.style.width = (100 / dictZoom) + 'vw';
        overlay.style.height = (100 / dictZoom) + 'vh';
        document.body.appendChild(overlay);

        function cleanupOverlay() {
            var el = document.getElementById('ob-fullscreen');
            if (el) el.remove();
        }

        function renderBoard() {
            var sbHtml = '';
            teamNamesArr.forEach(function(name, i) {
                var bg = i === currentTeam ? teamColors[i] : 'white';
                var fg = i === currentTeam ? 'white' : teamColors[i];
                sbHtml += '<div style="padding:15px 24px;border-radius:20px;border:4px solid ' + teamColors[i] + ';background:' + bg + ';color:' + fg + ';font-size:30px;font-weight:700;min-width:210px;text-align:center;transition:all 0.3s;display:flex;flex-direction:column;align-items:center;gap:6px' + (i === currentTeam ? ';box-shadow:0 4px 20px ' + teamColors[i] + '40' : '') + '">'
                    + '<div style="font-size:33px">' + name + '</div>'
                    + '<div style="display:flex;align-items:center;gap:12px">'
                    + '<button class="score-minus" data-team="' + i + '" style="width:48px;height:48px;border-radius:50%;border:3px solid currentColor;background:transparent;color:inherit;cursor:pointer;font-size:30px;font-weight:800;display:flex;align-items:center;justify-content:center">-</button>'
                    + '<span id="ob-score-' + i + '" style="font-size:48px;font-weight:800;min-width:75px">' + scores[i] + '</span>'
                    + '<button class="score-plus" data-team="' + i + '" style="width:48px;height:48px;border-radius:50%;border:3px solid currentColor;background:transparent;color:inherit;cursor:pointer;font-size:30px;font-weight:800;display:flex;align-items:center;justify-content:center">+</button>'
                    + '</div></div>';
            });
            var boxHtml = '';
            boxWords.forEach(function(w, i) {
                if (boxOpened[i]) {
                    boxHtml += '<div style="border-radius:18px;border:4px solid #c7d2fe;background:#eef2ff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;padding:9px">' + hintHtml(w, '70%') + '<span style="font-size:21px;font-weight:700;color:#4f46e5;text-align:center;line-height:1.1">' + esc(w.w) + '</span></div>';
                } else {
                    boxHtml += '<button class="ob-box" data-idx="' + i + '" style="border-radius:18px;border:4px solid ' + color + ';background:linear-gradient(135deg,' + color + ',' + color + 'dd);cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;transition:all 0.2s;font-weight:800;color:white;box-shadow:0 4px 15px ' + color + '30">'
                        + '<i class="fa-solid fa-box" style="font-size:42px"></i>'
                        + '<span style="font-size:33px;margin-top:6px">' + (i + 1) + '</span></button>';
                }
            });
            var cols = totalBoxes > 25 ? 8 : totalBoxes > 16 ? 7 : totalBoxes > 9 ? 6 : 5;
            var rows = Math.ceil(totalBoxes / cols);
            overlay.innerHTML = '<div style="display:flex;flex-direction:column;width:100%;height:100%">'
                + '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px">'
                + '<div style="display:flex;gap:12px;flex-wrap:wrap;flex:1;justify-content:center">' + sbHtml + '</div>'
                + '<button id="ob-exit-btn" style="width:66px;height:66px;border-radius:50%;border:4px solid #e2e8f0;background:white;cursor:pointer;font-size:33px;color:#94a3b8;display:flex;align-items:center;justify-content:center;flex-shrink:0;margin-left:24px" title="Tho\u00E1t"><i class="fa-solid fa-xmark"></i></button>'
                + '</div>'
                + '<div style="text-align:center;margin-bottom:15px"><span style="font-size:36px;font-weight:700;color:' + teamColors[currentTeam] + '"><i class="fa-solid fa-arrow-right mr-2"></i>L\u01B0\u1EE3t c\u1EE7a ' + teamNamesArr[currentTeam] + '</span></div>'
                + '<div style="display:grid;grid-template-columns:repeat(' + cols + ',1fr);grid-template-rows:repeat(' + rows + ',1fr);gap:8px;flex:1">' + boxHtml + '</div></div>';

            document.getElementById('ob-exit-btn').onclick = function() { cleanupOverlay(); };
            overlay.querySelectorAll('.ob-box').forEach(function(btn) {
                btn.onmouseenter = function() { btn.style.transform = 'scale(1.06)'; };
                btn.onmouseleave = function() { btn.style.transform = ''; };
                btn.onclick = function() { openBoxQuestion(parseInt(btn.dataset.idx)); };
            });
            overlay.querySelectorAll('.score-minus').forEach(function(btn) {
                btn.onclick = function(e) { e.stopPropagation(); var ti = parseInt(btn.dataset.team); scores[ti] = Math.max(0, scores[ti] - 100); document.getElementById('ob-score-' + ti).textContent = scores[ti]; };
            });
            overlay.querySelectorAll('.score-plus').forEach(function(btn) {
                btn.onclick = function(e) { e.stopPropagation(); var ti = parseInt(btn.dataset.team); scores[ti] += 100; document.getElementById('ob-score-' + ti).textContent = scores[ti]; };
            });
        }

        function openBoxQuestion(idx) {
            var w = boxWords[idx];
            var pt = points[idx];
            var others = shuffle(words.filter(function(x) { return x.w !== w.w; })).slice(0, 3);
            var options = shuffle([w].concat(others));
            boxOpened[idx] = true;

            // Font size from the longest single word, so words wrap only between words, never inside one
            var longest = 0;
            options.forEach(function(o) { String(o.w).split(/[\s\/]+/).forEach(function(t) { longest = Math.max(longest, t.length); }); });
            var optFs = longest <= 6 ? 42 : longest <= 8 ? 36 : longest <= 10 ? 32 : longest <= 12 ? 28 : 24;
            var optHtml = '';
            options.forEach(function(o) {
                optHtml += '<button class="ob-opt" data-word="' + esc(o.w) + '" style="padding:24px 14px;border-radius:24px;border:5px solid #e2e8f0;background:white;font-size:' + optFs + 'px;font-weight:700;cursor:pointer;transition:all 0.15s;word-break:normal;overflow-wrap:normal;hyphens:none;line-height:1.2;min-width:0">' + esc(o.w).replace(/\//g, '/<wbr>') + '</button>';
            });

            Swal.fire({
                html: '<div style="position:relative">'
                    + '<button id="ob-escape" style="position:absolute;top:-10px;right:-10px;width:54px;height:54px;border-radius:50%;border:3px solid #e2e8f0;background:white;cursor:pointer;font-size:28px;color:#94a3b8;display:flex;align-items:center;justify-content:center;z-index:10;transition:all 0.2s" title="B\u1ECF qua"><i class="fa-solid fa-xmark"></i></button>'
                    + '<div class="ob-q-team" style="font-size:36px;color:' + teamColors[currentTeam] + ';font-weight:700;margin-bottom:16px;text-align:center">' + teamNamesArr[currentTeam] + ' \u2014 ' + pt + ' \u0111i\u1EC3m</div>'
                    + '<div class="ob-q-layout" style="display:flex;gap:32px;align-items:center">'
                    + '<div class="ob-q-pic" style="flex-shrink:0">' + hintHtml(w, '360px') + '</div>'
                    + '<div style="flex:1;min-width:0;text-align:center">'
                    + '<div class="ob-q-q" style="font-size:42px;font-weight:700;color:#1e293b;margin-bottom:24px">' + (w.hint ? 'Who is this?' : (!w.img && w.vi ? 'Which phrase is it?' : 'What is this?')) + '</div>'
                    + '<div style="display:grid;grid-template-columns:1fr 1fr;gap:18px" id="ob-options">' + optHtml + '</div>'
                    + '</div></div></div>',
                showConfirmButton: false, showCloseButton: false, allowOutsideClick: false,
                width: 960,
                customClass: { popup: 'rounded-3xl', container: 'ob-swal-container' },
                didOpen: function() {
                    document.getElementById('ob-escape').onclick = function() {
                        boxOpened[idx] = false;
                        currentTeam = (currentTeam + 1) % teamCount;
                        Swal.close();
                        renderBoard();
                    };
                    document.querySelectorAll('.ob-opt').forEach(function(optBtn) {
                        optBtn.onclick = function() {
                            var isCorrect = optBtn.dataset.word === w.w;
                            if (isCorrect) {
                                scores[currentTeam] += pt; playSfx('correct');
                                optBtn.style.background = '#dcfce7'; optBtn.style.borderColor = '#22c55e'; optBtn.style.color = '#16a34a';
                                showConfetti(optBtn);
                            } else {
                                playSfx('wrong');
                                optBtn.style.background = '#fee2e2'; optBtn.style.borderColor = '#ef4444'; optBtn.style.color = '#dc2626';
                                showWrongX(optBtn);
                                var correctOpt = document.querySelector('.ob-opt[data-word="' + CSS.escape(w.w) + '"]');
                                if (correctOpt) { correctOpt.style.background = '#dcfce7'; correctOpt.style.borderColor = '#22c55e'; correctOpt.style.color = '#16a34a'; }
                            }
                            document.querySelectorAll('.ob-opt').forEach(function(b) { b.style.pointerEvents = 'none'; });
                            opened++;
                            currentTeam = (currentTeam + 1) % teamCount;
                            setTimeout(function() { Swal.close(); if (opened >= totalBoxes) showFinalScores(); else renderBoard(); }, 1500);
                        };
                    });
                }
            });
        }

        function showFinalScores() {
            var maxScore = Math.max.apply(null, scores);
            var winners = [];
            scores.forEach(function(s, i) { if (s === maxScore) winners.push(i); });
            var rows = '';
            scores.forEach(function(s, i) {
                var bdr = winners.indexOf(i) >= 0 ? '#f59e0b' : '#e2e8f0';
                var bg = winners.indexOf(i) >= 0 ? '#fffbeb' : 'white';
                var crown = winners.indexOf(i) >= 0 ? '\uD83D\uDC51 ' : '';
                rows += '<div style="padding:33px 42px;border-radius:28px;border:5px solid ' + bdr + ';background:' + bg + ';display:flex;justify-content:space-between;align-items:center"><span style="font-size:45px;font-weight:700;color:' + teamColors[i] + '">' + crown + teamNamesArr[i] + '</span><span style="font-size:54px;font-weight:800;color:#1e293b">' + s + '</span></div>';
            });
            overlay.innerHTML = '<div style="width:100%;text-align:center;display:flex;flex-direction:column;justify-content:center;height:100%">'
                + '<div style="font-size:150px;margin-bottom:30px">\uD83C\uDFC6</div>'
                + '<div style="font-size:60px;font-weight:800;color:#1e293b;margin-bottom:42px">K\u1EBFt qu\u1EA3</div>'
                + '<div style="display:flex;flex-direction:column;gap:24px;margin-bottom:48px">' + rows + '</div>'
                + '<div style="display:flex;gap:24px;justify-content:center">'
                + '<button id="ob-replay" style="padding:30px 66px;border-radius:28px;border:none;background:' + color + ';color:white;font-size:42px;font-weight:700;cursor:pointer;box-shadow:0 4px 20px rgba(0,0,0,0.15)"><i class="fa-solid fa-rotate-right" style="margin-right:15px"></i>Ch\u01A1i l\u1EA1i</button>'
                + '<button id="ob-close" style="padding:30px 66px;border-radius:28px;border:4px solid #e2e8f0;background:white;color:#64748b;font-size:42px;font-weight:700;cursor:pointer"><i class="fa-solid fa-xmark" style="margin-right:15px"></i>Tho\u00E1t</button>'
                + '</div></div>';
            document.getElementById('ob-replay').onclick = function() { cleanupOverlay(); renderOpenBox(words, container); };
            document.getElementById('ob-close').onclick = function() { cleanupOverlay(); };
        }
        renderBoard();
    }
    setupTeams();
}

// ========== FLASH CARD ==========
function renderFlashcard(words, container) {
    var cards = shuffle(words);
    var current = 0;
    var color = themeColor();
    var flipped = false;
    startTimer();
    enableDictAntiCheat();

    function showCard() {
        var c = cards[current];
        flipped = false;
        container.innerHTML = '<div style="width:100%">'
            + ketBar(timerHtml())
            + '<div class="ket-qrow"><span class="dict-act-q">' + (current+1) + ' / ' + cards.length + '</span></div>'
            + progressBar(current, cards.length, color)
            + '<div style="display:flex;gap:60px;align-items:center;justify-content:center">'
            + '<div id="fc-card" style="cursor:pointer;perspective:1000px;flex-shrink:0">'
            + '<div id="fc-inner" style="position:relative;width:560px;height:560px;transition:transform 0.6s;transform-style:preserve-3d">'
            + '<div style="position:absolute;width:100%;height:100%;backface-visibility:hidden;border-radius:32px;border:5px solid #e2e8f0;background:white;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:36px;box-shadow:0 12px 40px rgba(0,0,0,0.08)">'
            + hintHtml(c, '400px')
            + '<div class="fc-hint" style="font-size:36px;color:#94a3b8;font-weight:600;margin-top:24px"><i class="fa-solid fa-hand-pointer mr-2"></i>Nh\u1EA5n \u0111\u1EC3 l\u1EADt th\u1EBB</div>'
            + '</div>'
            + '<div style="position:absolute;width:100%;height:100%;backface-visibility:hidden;border-radius:32px;border:5px solid ' + color + ';background:linear-gradient(135deg,' + color + '10,' + color + '25);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:36px;transform:rotateY(180deg)">'
            + '<div class="fc-word" style="font-size:72px;font-weight:800;color:#1e293b;margin-bottom:12px">' + esc(c.w) + '</div>'
            + '<div class="fc-vi" style="font-size:48px;color:#64748b;font-weight:600;margin-bottom:24px">' + esc(c.vi || '') + '</div>'
            + '<div id="fc-speaker" style="font-size:60px;margin-bottom:18px">' + speakerBtn(c.w, '66px') + '</div>'
            + (c.img || c.hint ? '<div style="opacity:0.7">' + hintHtml(c, '180px') + '</div>' : '')
            + '</div></div></div>'
            + '<div style="flex:1;max-width:500px;display:flex;flex-direction:column;gap:24px;align-items:center">'
            + '<button id="fc-flip" style="width:100%;padding:30px 48px;border-radius:24px;border:none;background:' + color + ';color:white;font-size:42px;font-weight:700;cursor:pointer;box-shadow:0 4px 15px rgba(0,0,0,0.15)"><i class="fa-solid fa-rotate mr-2"></i>L\u1EADt th\u1EBB</button>'
            + '<div style="display:flex;gap:24px;width:100%">'
            + '<button id="fc-prev" style="flex:1;padding:24px;border-radius:24px;border:4px solid #e2e8f0;background:white;font-size:39px;font-weight:700;cursor:pointer;color:#64748b;transition:all 0.2s' + (current === 0 ? ';opacity:0.3;pointer-events:none' : '') + '"><i class="fa-solid fa-arrow-left mr-2"></i>Tr\u01B0\u1EDBc</button>'
            + '<button id="fc-next" style="flex:1;padding:24px;border-radius:24px;border:4px solid #e2e8f0;background:white;font-size:39px;font-weight:700;cursor:pointer;color:#64748b;transition:all 0.2s' + (current >= cards.length - 1 ? ';opacity:0.3;pointer-events:none' : '') + '">Ti\u1EBFp<i class="fa-solid fa-arrow-right ml-2"></i></button>'
            + '</div></div></div></div>';

        function flipCard() {
            flipped = !flipped;
            var inner = document.getElementById('fc-inner');
            if (inner) inner.style.transform = flipped ? 'rotateY(180deg)' : '';
            if (flipped) speak(c.w);
        }
        document.getElementById('fc-card').onclick = flipCard;
        document.getElementById('fc-flip').onclick = flipCard;
        document.getElementById('fc-prev').onclick = function() { if (current > 0) { current--; showCard(); } };
        document.getElementById('fc-next').onclick = function() { if (current < cards.length - 1) { current++; showCard(); } };
    }
    showCard();
}

// ========== ASSIGNMENT LINK ==========
function compressIndices(indices) {
    if (indices.length === 0) return '';
    indices.sort(function(a, b) { return a - b; });
    var ranges = [];
    var start = indices[0], end = indices[0];
    for (var i = 1; i < indices.length; i++) {
        if (indices[i] === end + 1) {
            end = indices[i];
        } else {
            ranges.push(start === end ? '' + start : start + '-' + end);
            start = end = indices[i];
        }
    }
    ranges.push(start === end ? '' + start : start + '-' + end);
    return ranges.join(',');
}

function decompressIndices(str) {
    if (!str) return [];
    var result = [];
    str.split(',').forEach(function(part) {
        if (part.indexOf('-') >= 0) {
            var se = part.split('-');
            for (var i = parseInt(se[0]); i <= parseInt(se[1]); i++) result.push(i);
        } else {
            result.push(parseInt(part));
        }
    });
    return result;
}

function generateAssignmentLink(topicKey, materialId, activityId, indices, totalCount) {
    var base = window.location.origin + window.location.pathname;
    var params = 'topic=' + encodeURIComponent(topicKey)
        + '&mat=' + encodeURIComponent(materialId)
        + '&act=' + encodeURIComponent(activityId);
    if (indices.length < totalCount) {
        params += '&idx=' + compressIndices(indices);
    }
    var url = base + '?dict=' + btoa(params);
    return window.signShareLink ? window.signShareLink(url) : url;   // hidden code: only this exact link opens for students
}

function checkAssignmentLink() {
    var search = window.location.search;
    if (search.indexOf('dict=') === -1) return false;
    try {
        var encoded = search.split('dict=')[1].split('&')[0];
        var decoded = atob(encoded);
        var params = {};
        decoded.split('&').forEach(function(p) {
            var kv = p.split('=');
            params[kv[0]] = decodeURIComponent(kv[1]);
        });
        if (!params.topic || !params.act) return false;
        window._dictAssignment = params;
        return true;
    } catch(e) { return false; }
}

window.handleDictAssignment = function() {
    var p = window._dictAssignment;
    if (!p) return;
    var topic = TOPICS[p.topic];
    if (!topic) return;
    var matLevel = FOLDER_TO_LEVEL[p.mat] || p.mat || 'pre-a1-starters';
    var allWords = getWordsForLevel(topic, matLevel);
    var selectedWords;
    if (p.idx !== undefined) {
        var indices = decompressIndices(p.idx);
        if (indices.length === 0) {
            selectedWords = allWords;
        } else {
            selectedWords = indices.map(function(i) { return allWords[i]; }).filter(Boolean);
        }
    } else if (p.words) {
        var selectedKeys = p.words.split(',');
        selectedWords = allWords.filter(function(w) { return selectedKeys.indexOf(w.w) >= 0; });
    } else {
        selectedWords = allWords;
    }
    if (selectedWords.length === 0) selectedWords = allWords;

    dictCurrentLevel = LEVEL_LABELS[matLevel] || p.mat || '';
    dictCurrentTopic = topic.name || p.topic || '';
    var actObj = null;
    ACTIVITIES.forEach(function(a) { if (a.id === p.act) actObj = a; });
    dictCurrentActivity = actObj ? actObj.name : p.act || '';

    dictAskCode(function() {
        if (typeof enterFullscreen === 'function') enterFullscreen();
        var box = resetDictOverlay();
        switch (p.act) {
            case 'quiz': renderQuiz(selectedWords, box); break;
            case 'matching': renderMatching(selectedWords, box); break;
            case 'anagram': if (topic.verbs) renderVerbForms(selectedWords, box, 'anagram'); else renderAnagram(selectedWords, box); break;
            case 'type-answer': if (topic.verbs) renderVerbForms(selectedWords, box, 'type'); else renderTypeAnswer(selectedWords, box); break;
            case 'open-box': renderOpenBox(selectedWords, box); break;
            case 'true-false': renderTrueFalse(selectedWords, box); break;
            case 'flashcard': renderFlashcard(selectedWords, box); break;
        }
    });
};

// ========== MAIN ==========
window.renderVocabActivity = function(materialId, folderId, subfolderId, activityId, subfolder, container) {
    var box = resetDictOverlay();
    var levelId = FOLDER_TO_LEVEL[folderId] || materialId;
    dictCurrentLevel = LEVEL_LABELS[levelId] || folderId;
    dictCurrentTopic = subfolder.name || '';
    var actObj = null;
    ACTIVITIES.forEach(function(a) { if (a.id === activityId) actObj = a; });
    dictCurrentActivity = actObj ? actObj.name : activityId;
    var topic = TOPICS[subfolder.vocabTopic];
    if (!topic) {
        box.innerHTML = '<div style="text-align:center;padding:40px"><p style="font-size:28px;color:#94a3b8">Kh\u00F4ng t\u00ECm th\u1EA5y ch\u1EE7 \u0111\u1EC1 n\u00E0y.</p></div>';
        return;
    }
    if (topic.activities && topic.activities.indexOf(activityId) < 0) {
        box.innerHTML = '<div style="text-align:center;padding:40px"><p style="font-size:28px;color:#94a3b8">Ho\u1EA1t \u0111\u1ED9ng kh\u00F4ng h\u1EE3p l\u1EC7.</p></div>';
        return;
    }
    var allWords = getWordsForLevel(topic, levelId);
    if (allWords.length === 0) {
        box.innerHTML = '<div style="text-align:center;padding:40px"><p style="font-size:28px;color:#94a3b8">Ch\u01B0a c\u00F3 t\u1EEB v\u1EF1ng cho ch\u1EE7 \u0111\u1EC1 n\u00E0y.</p></div>';
        return;
    }

    function startActivity(w) {
        dictAskCode(function() {
            if (typeof enterFullscreen === 'function') enterFullscreen();
            switch (activityId) {
                case 'quiz': renderQuiz(w, box); break;
                case 'matching': renderMatching(w, box); break;
                case 'anagram': if (topic.verbs) renderVerbForms(w, box, 'anagram'); else renderAnagram(w, box); break;
                case 'type-answer': if (topic.verbs) renderVerbForms(w, box, 'type'); else renderTypeAnswer(w, box); break;
                case 'open-box': renderOpenBox(w, box); break;
                case 'true-false': renderTrueFalse(w, box); break;
                case 'flashcard': renderFlashcard(w, box); break;
                default: box.innerHTML = '<div style="text-align:center;padding:40px"><p style="font-size:28px;color:#94a3b8">Ho\u1EA1t \u0111\u1ED9ng kh\u00F4ng h\u1EE3p l\u1EC7.</p></div>';
            }
        });
    }

    renderWordPicker(topic, levelId, activityId, box, startActivity);
};

if (checkAssignmentLink()) {
    window.addEventListener('load', function() {
        setTimeout(function() {
            // a student may open only a shared link (with its hidden code); app.js already sent them home
            if (window.location.search.indexOf('dict=') === -1) return;
            if (window.studentMayOpen && !window.studentMayOpen(window.location.hash || '#/')) return;
            window.handleDictAssignment();
        }, 500);
    });
}

})();
