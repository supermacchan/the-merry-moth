// The Merry Moth | December 2026
// Sealed correspondence. Open in the calendar, not here!
const activities = {
    "1": {
        "title": "A Cup of Christmas Cheer",
        "content": "<p>Dear guest,</p>\n<p>The first candle of December deserves a little ceremony. Outside, winter is settling into its chair; inside, there is absolutely no reason to hurry.</p>\n<p>Make yourself a festive drink of your choosing, light a candle somewhere safe, and enjoy the two together. For a few minutes, let the only thing demanding your attention be the contents of your cup.</p>\n<div class=\"signature\">With the first spark of winter magic,<br>Your Innkeeper</div>"
    },
    "2": {
        "title": "The Sound of December",
        "content": "<p>Dear guest,</p>\n<p>Every respectable inn needs a winter soundtrack. Ours has suffered a regrettable shortage of musicians since the resident moths proved incapable of holding a tune.</p>\n<p>Assemble a playlist of your favourite festive music. Include the songs that make you nostalgic, the ones that make you dance, and even the deeply embarrassing ones. The Innkeeper exercises no musical jurisdiction.</p>\n<div class=\"signature\">Yours in questionable harmonies,<br>Your Innkeeper</div>"
    },
    "3": {
        "title": "A Corner of Enchantment",
        "content": "<p>Dear guest,</p>\n<p>A whole room need not be transformed for Christmas to find its way inside. Sometimes all it takes is a tiny island of sparkle amid the ordinary.</p>\n<p>Decorate your desk or another favourite corner. A string of lights, a little ornament or a sprig of greenery will do splendidly. Give your eyes somewhere lovely to wander during the day.</p>\n<div class=\"signature\">With a pocketful of stardust,<br>Your Innkeeper</div>"
    },
    "4": {
        "title": "The Comfort of a Familiar Ending",
        "content": "<p>Dear guest,</p>\n<p>Tonight, I prescribe a film whose plot can be deduced approximately four minutes after the opening credits. There may be a small town, a bakery and an alarming shortage of communication skills.</p>\n<p>Choose a wonderfully predictable Christmas film, acquire a blanket and enjoy the certainty of a happy ending. Critical analysis is strictly optional.</p>\n<div class=\"signature\">Yours in cinematic cheese,<br>Your Innkeeper</div>"
    },
    "5": {
        "title": "The Evergreen Guest",
        "content": "<p>Dear guest,</p>\n<p>There is a distinguished visitor awaiting admission to our festivities. It has branches, excellent posture and an unfortunate tendency to attract feline inspectors.</p>\n<p>Put up and decorate your Christmas tree. Take your time choosing where each little treasure belongs, then switch on the lights and admire your work. Any cats involved are hereby appointed unofficial quality inspectors.</p>\n<div class=\"signature\">With evergreen affection,<br>Your Innkeeper</div>"
    },
    "6": {
        "title": "The Merchant’s Expedition",
        "content": "<p>Dear guest,</p>\n<p>Today we venture into the noble art of finding small treasures for other people. A successful expedition need not involve conquering every shop in the realm.</p>\n<p>Spend a little time Christmas gift shopping, online or in person. Choose something with the recipient in mind, and remember that a thoughtful little thing is quite enough. You may also award yourself a refreshment for surviving the merchants.</p>\n<div class=\"signature\">Yours in festive acquisitions,<br>Your Innkeeper</div>"
    },
    "7": {
        "title": "Post from the Hearth",
        "content": "<p>Dear guest,</p>\n<p>There is something rather special about receiving a piece of paper that another person has held, decorated and thought about. Even an imperfect little drawing carries a warmth no printing press can quite reproduce.</p>\n<p>Make a Christmas card or two by hand. Draw, collage, paint or scribble to your heart’s content. Wonky stars are particularly welcome at this establishment.</p>\n<div class=\"signature\">With ink on my fingers,<br>Your Innkeeper</div>"
    },
    "8": {
        "title": "The Winter Workshop",
        "content": "<p>Dear guest,</p>\n<p>The workshop is open, the hearth is warm, and the management has conveniently misplaced every deadline.</p>\n<p>Bring out your knitting or another craft, put on some festive ambience, and spend a little while making something with your hands. You need not finish anything. A few stitches are a perfectly respectable evening’s work.</p>\n<div class=\"signature\">Yours in tangled yarn,<br>Your Innkeeper</div>"
    },
    "9": {
        "title": "A Little Winter Alchemy",
        "content": "<p>Dear guest,</p>\n<p>I have discovered a spell that makes a home smell as though Christmas itself has taken up residence. Fortunately, it requires neither a spell slot nor an alarming sacrifice.</p>\n<p>Make a little simmer pot with water, orange slices and cinnamon, adding other spices if you fancy. Keep it gently simmering while you are nearby, top up the water as needed, and turn it off before leaving. Enjoy the fragrance of your entirely legal potion.</p>\n<div class=\"signature\">Yours in fragrant sorcery,<br>Your Innkeeper</div>"
    },
    "10": {
        "title": "An Evening in Another Realm",
        "content": "<p>Dear guest,</p>\n<p>The Innkeeper has heard rumours of distant kingdoms accessible through a rather peculiar glowing rectangle. Apparently one can visit them without putting on boots.</p>\n<p>Choose a cosy game, gather some festive snacks and disappear into another world for a while. There are no achievements required for tonight’s adventure.</p>\n<div class=\"signature\">With a fully replenished inventory,<br>Your Innkeeper</div>"
    },
    "11": {
        "title": "Between the Pages",
        "content": "<p>Dear guest,</p>\n<p>A good story is a doorway, and a winter evening is an excellent excuse to leave it open. I have reserved a quiet seat for you beside the imaginary fire.</p>\n<p>Read a festive story, a chapter of a book or a Christmas fanfiction. A familiar favourite is just as welcome as something new. Let somebody else do the storytelling tonight.</p>\n<div class=\"signature\">Yours between the book covers,<br>Your Innkeeper</div>"
    },
    "12": {
        "title": "A Treasure for the Tree",
        "content": "<p>Dear guest,</p>\n<p>The finest ornaments are not necessarily the ones that glitter most extravagantly. Some are precious simply because they remember the hands that made them.</p>\n<p>Make a little Christmas ornament from whatever materials you have available. Paper, yarn, clay or a ribbon can become something delightful. Give it a place on the tree when it is ready.</p>\n<div class=\"signature\">With a ribbon and a flourish,<br>Your Innkeeper</div>"
    },
    "13": {
        "title": "The Lantern Hunter",
        "content": "<p>Dear guest,</p>\n<p>Beyond our door, the town has dressed itself in winter finery. There are little pools of light, curious reflections and decorations waiting to be noticed.</p>\n<p>If the weather and circumstances permit, take a short walk with your camera or phone and photograph some festive decorations around town. A handful of lovely pictures is plenty. If staying indoors is preferable, photograph the lights you can see from home instead.</p>\n<div class=\"signature\">Yours in pursuit of light,<br>Your Innkeeper</div>"
    },
    "14": {
        "title": "A Thousand Little Pieces",
        "content": "<p>Dear guest,</p>\n<p>Today’s entertainment comes in fragments. Unlike most of life’s puzzles, this one comes with a picture on the box and absolutely no expectation of emotional growth.</p>\n<p>Bring out a jigsaw puzzle, settle somewhere comfortable and enjoy finding a few pieces that belong together. Finishing it is not part of the assignment.</p>\n<div class=\"signature\">With the missing corner piece,<br>Your Innkeeper</div>"
    },
    "15": {
        "title": "The Royal Biscuit Commission",
        "content": "<p>Dear guest,</p>\n<p>Every inn of distinction requires festive biscuits. Fortunately, a discerning patron need not personally wield a rolling pin when a talented household baker may be available.</p>\n<p>Commission your beloved to make some festive biscuits, should they be willing. Your own duties are those of esteemed taste tester and enthusiastic appreciator. Should the royal bakery be closed, a visit to an actual bakery is an entirely legitimate alternative.</p>\n<div class=\"signature\">Yours in crumbs and diplomacy,<br>Your Innkeeper</div>"
    },
    "16": {
        "title": "A Story Beneath the Mistletoe",
        "content": "<p>Dear guest,</p>\n<p>Somewhere in a fictional universe, two characters are going about their business, blissfully unaware that their author is considering subjecting them to Christmas.</p>\n<p>Write a little festive fanfiction scene. Give your characters a winter tradition, a ridiculous decoration, a tender moment or a truly spectacular misunderstanding. It need not belong to any existing chapter, and nobody else need ever read it.</p>\n<div class=\"signature\">With a freshly sharpened quill,<br>Your Innkeeper</div>"
    },
    "17": {
        "title": "The Painter’s Winter",
        "content": "<p>Dear guest,</p>\n<p>The snow may have borrowed all the white paint, but I suspect there are still a few colours left in the cupboard.</p>\n<p>Draw or paint something festive today. A tiny moth in a scarf, a winter landscape, a bauble or something entirely your own. This is an invitation to play with colour, not an examination at the Royal Academy.</p>\n<div class=\"signature\">Yours in glorious pigment,<br>Your Innkeeper</div>"
    },
    "18": {
        "title": "A Feast Without Formalities",
        "content": "<p>Dear guest,</p>\n<p>The dining room has abandoned all pretence of fine dining tonight. The plates are mismatched, the candles are lit, and the menu consists entirely of things one actually wants to eat.</p>\n<p>Assemble a festive grazing board with your favourite cheeses, fruit, crackers, sweets or whatever delights you. No cooking required. Arrange it prettily if you wish, then dismantle your masterpiece with enthusiasm.</p>\n<div class=\"signature\">With compliments from the kitchen,<br>Your Innkeeper</div>"
    },
    "19": {
        "title": "The Very Small Adventurers",
        "content": "<p>Dear guest,</p>\n<p>An urgent dispatch has arrived from the branches of a Christmas tree. The decorations are enormous, the tinsel is treacherous, and a party of adventurers appears to have encountered a rather serious problem of scale.</p>\n<p>Gather your players for your Christmas-themed D&D one-shot, if tonight is the appointed evening. May the dice be entertaining, the tiny heroes resourceful, and your carefully prepared plans survive at least the opening scene. If the session falls on another day, exchange this invitation with the gaming festivities on the 26th.</p>\n<div class=\"signature\">Yours behind the Dungeon Master’s screen,<br>Your Innkeeper</div>"
    },
    "20": {
        "title": "A Table by the Window",
        "content": "<p>Dear guest,</p>\n<p>Even an innkeeper occasionally recommends visiting another establishment. There is a particular pleasure in being brought a warm drink while the world goes about its business beyond the window.</p>\n<p>Visit a cosy café and order something festive. Bring a book, a notebook or simply yourself. If going out is not practical today, recreate the café experience at home with your favourite mug.</p>\n<div class=\"signature\">With a reserved seat and warm regards,<br>Your Innkeeper</div>"
    },
    "21": {
        "title": "Ribbons and Secrets",
        "content": "<p>Dear guest,</p>\n<p>The wrapping room is now open. Within its walls, ordinary objects acquire mysterious shapes and the end of the sticky tape becomes the most elusive creature in the known world.</p>\n<p>Wrap some Christmas presents while listening to festive music. Enjoy choosing the paper and ribbons, or embrace the wonderfully chaotic art of wrapping awkward objects.</p>\n<div class=\"signature\">Yours in stubborn sticky tape,<br>Your Innkeeper</div>"
    },
    "22": {
        "title": "A Little Letter of Your Own",
        "content": "<p>Dear guest,</p>\n<p>I have been sending you letters all month, but today I would like to lend you my quill. Some of the finest gifts cannot be wrapped at all.</p>\n<p>Send a heartfelt message to someone whose presence has made your year a little brighter. Tell them something you appreciate about them, however small. There is no need for a grand speech, and no reply is required.</p>\n<div class=\"signature\">With warmth enough to share,<br>Your Innkeeper</div>"
    },
    "23": {
        "title": "A Portrait in Fairy Lights",
        "content": "<p>Dear guest,</p>\n<p>There is something rather enchanting about the way ordinary things transform beneath the glow of Christmas lights.</p>\n<p>Gather your camera, a few festive decorations and a willing (or exceptionally glamorous) model. Play with shadows, reflections, colours and little arrangements. Capture a bit of Christmas magic through your lens. Should your model be a particularly vain little vampire, do remember to photograph him from his good side. He will undoubtedly insist that every side is his good side.</p>\n<div class=\"signature\">Yours in artistic pursuits,<br>Your Innkeeper</div>"
    },
    "24": {
        "title": "The Grand Order of Doing Nothing",
        "content": "<p>Dear guest,</p>\n<p>By decree of the Innkeeper, tonight has been declared gloriously lazy. All unnecessary obligations have been banished from the premises, and the blanket has been promoted to ceremonial attire.</p>\n<p>Spend the evening doing precisely what feels comfortable. Summon Pablo, the distinguished hot water bottle, if warmth is required. Games, stories, naps and staring peacefully into space are all recognised forms of celebration.</p>\n<div class=\"signature\">Yours from beneath an enormous blanket,<br>Your Innkeeper</div>"
    },
    "25": {
        "title": "A Christmas Long Ago",
        "content": "<p>Dear guest,</p>\n<p>Some Christmas memories live in the smallest things: a familiar melody, a particular sweet, a film we watched until we knew every line.</p>\n<p>Revisit something you loved about Christmas as a child. It might be a cartoon, a song, a treat or a little tradition. Enjoy it for what it is today, without asking it to recreate the past perfectly.</p>\n<div class=\"signature\">With a little nostalgic sparkle,<br>Your Innkeeper</div>"
    },
    "26": {
        "title": "Christmas in a Distant Kingdom",
        "content": "<p>Dear guest,</p>\n<p>I am reliably informed that even imaginary worlds have their own winter festivities. Some feature snow, some feature peculiar costumes, and some apparently feature loot.</p>\n<p>Celebrate Christmas in a video game. Explore a seasonal event, decorate a virtual home or seek out a snowy corner of a favourite world. If today is your D&D session instead, exchange this invitation with the one on the 19th.</p>\n<div class=\"signature\">Yours in festive side quests,<br>Your Innkeeper</div>"
    },
    "27": {
        "title": "The Cabinet of Small Wonders",
        "content": "<p>Dear guest,</p>\n<p>Before the year packs its bags, I would like to rescue a few treasures from its pockets. Not necessarily the grand occasions; sometimes the smallest memories are the ones worth keeping.</p>\n<p>Collect a handful of favourite memories from 2026. Photos, screenshots, lovely messages, creative milestones or moments that made you laugh will all do. Keep them together somewhere you can revisit.</p>\n<div class=\"signature\">Yours in the keeping of treasures,<br>Your Innkeeper</div>"
    },
    "28": {
        "title": "Cards by Candlelight",
        "content": "<p>Dear guest,</p>\n<p>The year is growing quiet, and the space between endings and beginnings seems particularly suited to a little reflection.</p>\n<p>Settle by your altar or another peaceful spot and draw a few tarot cards. You might reflect on what the year taught you, what you wish to leave behind and what you would like to carry forward. Treat the cards as companions for reflection rather than obligations or predictions.</p>\n<div class=\"signature\">With a candle for the road ahead,<br>Your Innkeeper</div>"
    },
    "29": {
        "title": "To a Guest Yet to Arrive",
        "content": "<p>Dear guest,</p>\n<p>There is a guest I cannot introduce you to just yet, though I suspect you will have a great deal in common. They will be arriving in December of next year.</p>\n<p>Write a letter to your future self. Tell them what life feels like now, what you hope they have enjoyed, and what you would like them to remember. Seal it away until next December, with no demands upon the person who will open it.</p>\n<div class=\"signature\">Yours across the turning year,<br>Your Innkeeper</div>"
    },
    "30": {
        "title": "A Little Sanctuary",
        "content": "<p>Dear guest,</p>\n<p>Before we bid this year farewell, there is room for one last arrangement of beautiful and meaningful things. A small sanctuary can hold an extraordinary amount of feeling.</p>\n<p>Give your altar a festive or winter-inspired arrangement. Choose crystals, greenery, ornaments or other objects that feel meaningful to you. Light a candle if you wish and can do so safely, and enjoy the little space you have made.</p>\n<div class=\"signature\">With quiet winter blessings,<br>Your Innkeeper</div>"
    },
    "31": {
        "title": "One Last Toast",
        "content": "<p>Dear guest,</p>\n<p>The last evening of December has arrived. Whether you opened every letter, a handful, or only this one, your place at our hearth has always been yours.</p>\n<p>Pour yourself something you enjoy and raise a glass to the person who made it through this year. To the things you created, the joys you found, the difficult days you navigated, and the moments that belonged entirely to you. There is nothing left to earn here. Thank you for spending a little of your winter at The Merry Moth. The door will remain open, and your letters will be waiting whenever you wish to return.</p>\n<div class=\"signature\">With all the warmth of our little hearth,<br>Your Innkeeper</div>"
    }
};
