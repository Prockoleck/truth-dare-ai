const state = {
  players: [],
  selectedPlayerIndex: -1,
  currentRotation: 0,
  isSpinning: false,
  isLoading: false,
  gameStarted: false,
  usedContent: [],
};

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const setup = $('#setup');
const game = $('#game');
const playerInput = $('#playerInput');
const addBtn = $('#addBtn');
const playerList = $('#playerList');
const playerCount = $('#playerCount');
const startBtn = $('#startBtn');
const arena = $('#arena');
const playersContainer = $('#playersContainer');
const bottle = $('#bottle');

const spinBtn = $('#spinBtn');
const selectedPlayerDisplay = $('#selectedPlayerDisplay');
const truthBtn = $('#truthBtn');
const dareBtn = $('#dareBtn');
const contentDisplay = $('#contentDisplay');
const loadingIndicator = $('#loadingIndicator');
const difficultySelect = $('#difficultySelect');
const resetBtn = $('#resetBtn');
const backBtn = $('#backBtn');

const DATA = {
  truth: {
    easy: [
      "What's the most embarrassing song on your phone?",
      "What was your childhood nickname?",
      "What's the weirdest food combination you like?",
      "Have you ever eaten something off the floor?",
      "What's the most childish thing you still do?",
      "What movie makes you cry every time?",
      "What's your guiltiest TV pleasure?",
      "Have you ever stalked someone's social media?",
      "What's your most irrational fear?",
      "What's the worst haircut you've ever had?",
      "What's a hidden talent nobody knows about?",
      "What's the dumbest way you've injured yourself?",
      "What's the most embarrassing thing your parents caught you doing?",
      "What's the last lie you told?",
      "Have you ever re-gifted a present?",
      "What's your secret comfort food?",
      "What's the worst fashion choice you've made?",
      "Have you ever pretended to like a food to be polite?",
      "What's your most useless skill?",
      "What's the most embarrassing purchase you've made?",
      "What's the longest you've gone without showering?",
      "Have you ever picked your nose and eaten it?",
      "What's the most awkward thing you've said on a date?",
      "What's the worst joke you find hilarious?",
      "Have you ever walked into a glass door?",
      "What's the most embarrassing thing in your search history?",
      "What animal do you act like when nobody is watching?",
      "What's your most embarrassing childhood memory?",
      "Have you ever farted in public and blamed someone else?",
      "What's the weirdest dream you've ever had?",
      "What's the most embarrassing ringtone you've used?",
      "Have you ever accidentally liked an old Instagram photo?",
      "What's a secret talent that nobody knows about?",
      "What's the most childish thing you still sleep with?",
      "What's the worst gift you've ever received?",
      "Have you ever been caught talking to yourself?",
      "What's your most embarrassing autocorrect story?",
      "What's the most awkward hug you've had?",
      "Have you ever waved back at someone who was waving at someone else?",
      "What's the worst nickname someone has called you?",
      "What's the most embarrassing phase you went through?",
      "Have you ever cried during a commercial?",
      "What's the pettiest reason you've stopped talking to someone?",
      "What's the most useless thing you own?",
      "Have you ever been scared of a children's movie?",
      "What's your most irrational pet peeve?",
      "What's the worst impression you can do?",
      "Have you ever laughed at something inappropriate?",
      "What's the silliest thing you're afraid of?",
      "What's the most embarrassing bookmark you have?",
      "Have you ever danced in public thinking nobody was watching?",
      "What's the worst karaoke song you've performed?",
      "What's the most awkward family photo of you?",
      "Have you ever pretended to understand a conversation you didn't?",
      "What's the cringiest post you've made on social media?",
      "What's the most embarrassing thing in your bedroom?",
      "Have you ever worn mismatched socks on purpose?",
      "What's the worst thing you've burnt while cooking?",
      "What's the most ridiculous thing you've cried over?",
      "Have you ever tripped up the stairs in public?",
      "What's your most embarrassing pimple story?",
      "What's your guilty pleasure song you blast in the car alone?",
      "Have you ever taken a bite of something thinking it was yours and it wasn't?",
      "What's the worst haircut you've given yourself?",
      "What's the most embarrassing voicemail you've received?",
      "Have you ever been caught picking a wedgie?",
      "What's the most embarrassing alarm sound you've used?",
      "What's the weirdest thing in your bag right now?",
      "Have you ever worn the same outfit two days in a row?",
      "What's the worst advice you've ever followed?",
      "What's your most embarrassing celebrity crush?",
      "Have you ever snort-laughed in a quiet room?",
      "What's the most embarrassing thing you've done for attention?",
      "What's the weirdest thing you believed as a child?",
      "Have you ever had a crush on a cartoon character?",
      "What's the most embarrassing way you found out about Santa?",
      "What's the most awkward silence you've experienced?",
      "Have you ever waved at a stranger thinking they were your friend?",
      "What's the worst hairstyle you've had?",
      "What's the most embarrassing thing you still do when alone?",
      "Have you ever been caught smelling your own armpits?",
      "What's your most embarrassing childhood career aspiration?",
      "What's the worst costume you've worn to a party?",
      "Have you ever laughed so hard you snorted food out of your nose?",
      "What's the most embarrassing thing you've said in your sleep?",
      "What's the pettiest thing you've done out of jealousy?",
      "Have you ever blamed a fart on an animal?",
      "What's the most embarrassing thing you've bought online?",
      "What's the worst dance move you have?",
      "Have you ever accidentally called a teacher mom or dad?",
      "What's the most embarrassing thing in your photo gallery?",
      "What's the weirdest combination of leftovers you've eaten?",
      "Have you ever picked a wedgie in public thinking nobody saw?",
      "What's the most embarrassing word you've mispronounced?",
      "What's the worst song you know all the lyrics to?",
      "Have you ever been caught singing into a hairbrush?",
      "What's the most embarrassing thing you've done to impress a crush?",
      "What's the dumbest thing you've Googled?",
      "Have you ever put your shirt on backwards and not noticed?",
      "What's the most embarrassing nickname you've given someone?",
    ],
    medium: [
      "What's the most mischievous thing you've done in school?",
      "What secret have you never told your parents?",
      "What's the biggest trouble you've ever been in?",
      "Have you ever pretended to like a gift you hated?",
      "What's the most awkward date you've been on?",
      "What's the worst thing you've said behind someone's back?",
      "Have you ever cheated on a test?",
      "What's the most embarrassing thing you've done while drunk?",
      "What's the biggest lie you've told to get out of trouble?",
      "Have you ever stolen something?",
      "What's the most embarrassing reason you broke up with someone?",
      "What's the most scandalous thing you've done in a public place?",
      "Have you ever been caught checking someone out?",
      "What's the worst thing you've done to a sibling?",
      "What's the most embarrassing crush you've ever had?",
      "Have you ever read someone else's messages without permission?",
      "What's the most awkward conversation you've overheard?",
      "What's the most embarrassing thing you've done to get someone's attention?",
      "Have you ever lied about your age?",
      "What's the most embarrassing thing you've posted online?",
      "What's the biggest rumor you've started?",
      "Have you ever blamed someone else for something you did?",
      "What's the most awkward thing you've walked in on?",
      "What's the most embarrassing thing you've said to a crush?",
      "Have you ever gone through someone's phone?",
      "What's the worst date you've ever been on?",
      "What's the most embarrassing thing your sibling knows about you?",
      "Have you ever taken something from a hotel room?",
      "What's the most awkward text you've accidentally sent?",
      "What's the biggest secret you've kept from your friends?",
      "Have you ever fake-laughed at a joke you didn't get?",
      "What's the most embarrassing thing you've worn?",
      "What's the worst thing you've done while housesitting?",
      "Have you ever been caught in a lie?",
      "What's the most awkward moment you've had with an ex?",
      "What's the most embarrassing thing you've done at work or school?",
      "Have you ever peeked at someone else's test?",
      "What's the worst rumor you've heard about yourself?",
      "What's the most embarrassing thing a family member has caught you doing?",
      "Have you ever had a crush on a friend's partner?",
      "What's the most awkward gift you've received?",
      "What's the most embarrassing thing you've done at a party?",
      "Have you ever pretended to be sick to avoid something?",
      "What's the worst thing you've done to get revenge?",
      "What's the most awkward encounter you've had with a stranger?",
      "What's the most embarrassing thing you've done on social media?",
      "Have you ever been caught picking a booger?",
      "What's the biggest secret you're keeping right now?",
      "What's the most embarrassing thing you've done in a fitting room?",
      "Have you ever snuck out of the house?",
      "What's the most awkward thing you've said in an interview?",
      "What's the most embarrassing thing you've done at a restaurant?",
      "Have you ever had a wardrobe malfunction?",
      "What's the worst thing you've done to a friend?",
      "What's the most embarrassing thing you've done in front of a celebrity?",
      "Have you ever pretended to like a movie everyone loved?",
      "What's the most awkward DM you've sent?",
      "What's the most embarrassing thing you've done at the gym?",
      "Have you ever been caught staring at someone?",
      "What's the worst thing you've done while babysitting?",
      "What's the most embarrassing thing you've done at the beach?",
      "Have you ever eavesdropped on a conversation?",
      "What's the most embarrassing thing you've done in a car?",
      "What's the biggest mistake you've made on a test?",
      "Have you ever used a fake ID?",
      "What's the most awkward interaction you've had with a teacher?",
      "What's the most embarrassing thing you've done at a wedding?",
      "Have you ever crashed a party?",
      "What's the worst thing you've done at a sleepover?",
      "What's the most embarrassing thing you've done at the pool?",
      "Have you ever been caught picking a wedgie in public?",
      "What's the most awkward thing you've said to a boss?",
      "What's the most embarrassing thing you've done at a funeral?",
      "Have you ever been caught smelling your breath?",
      "What's the worst thing you've done on public transport?",
      "What's the most embarrassing thing you've done at a concert?",
      "Have you ever been caught in a compromising position?",
      "What's the most awkward family dinner moment you've had?",
      "What's the most embarrassing thing you've done while camping?",
      "Have you ever lied on a resume?",
      "What's the worst thing you've done at a restaurant?",
      "What's the most embarrassing thing you've done at the mall?",
      "Have you ever been caught taking a selfie?",
      "What's the most awkward gym moment you've had?",
      "What's the most embarrassing thing you've done while traveling?",
      "Have you ever been caught picking your nose?",
      "What's the worst thing you've said to a partner?",
      "What's the most embarrassing thing you've done at a library?",
      "Have you ever pretended to know someone you didn't?",
      "What's the most awkward birthday party moment you've had?",
      "What's the most embarrassing thing you've done in an elevator?",
      "Have you ever been caught singing in the shower?",
      "What's the worst thing you've done at a hotel?",
      "What's the most embarrassing thing you've done at a park?",
      "Have you ever been caught talking in your sleep?",
      "What's the most awkward thing you've said to a stranger?",
      "What's the most embarrassing thing you've done in a movie theater?",
      "What's the most awkward thing you've said to a friend?",
      "Have you ever lied about liking someone's cooking?",
      "What's the most embarrassing thing you've done in public?",
    ],
    hard: [
      "What's the biggest secret you're keeping from your partner?",
      "What's the worst thing you've done to a friend?",
      "Have you ever betrayed someone's trust?",
      "What's the most shameful thing you've done for money?",
      "What truth would ruin your life if it came out?",
      "What's the most selfish thing you've ever done?",
      "Have you ever manipulated someone for personal gain?",
      "What's the worst thing you've ever said to someone you loved?",
      "What secret are you most afraid of people finding out?",
      "Have you ever cheated in a serious relationship?",
      "What's the biggest lie you've told that changed your life?",
      "Have you ever intentionally hurt someone emotionally?",
      "What's the most reckless thing you've done with your safety?",
      "What's the most unethical thing you've done at work?",
      "Have you ever destroyed something valuable out of anger?",
      "What's the most humiliating thing you've done for approval?",
      "Have you ever taken advantage of someone's kindness?",
      "What's the biggest betrayal you've committed?",
      "What's the most disturbing thought you've had about someone close?",
      "Have you ever wished something bad would happen to someone?",
      "What's the worst thing you've done while angry?",
      "Have you ever spied on someone?",
      "What's the most shameful secret from your past?",
      "Have you ever gaslit someone?",
      "What's the most toxic relationship you've stayed in and why?",
      "What's the worst thing you've done to get ahead in life?",
      "Have you ever broken someone's heart intentionally?",
      "What's the darkest thing you've ever found attractive?",
      "Have you ever sabotaged someone else?",
      "What's the most irresponsible thing you've done as an adult?",
      "Have you ever lied to get out of a serious commitment?",
      "What's the worst thing you've done while driving?",
      "Have you ever threatened someone?",
      "What's the deepest secret you've kept from your family?",
      "Have you ever stolen from someone you know?",
      "What's the most embarrassing fetish or fantasy you have?",
      "Have you ever spread a rumor that ruined someone's reputation?",
      "What's the worst thing you've done while drunk?",
      "Have you ever pretended to be someone else online?",
      "What's the most morally questionable thing you've done?",
      "Have you ever ghosted someone after they opened up to you?",
      "What's the biggest financial secret you're hiding?",
      "Have you ever used someone for their connections?",
      "What's the darkest joke you've made that actually reflects how you feel?",
      "Have you ever let someone take the blame for something you did?",
      "What's the most dangerous situation you've put yourself in?",
      "Have you ever hidden a serious health issue from loved ones?",
      "What's the worst thing you've done out of jealousy?",
      "Have you ever been involved in something illegal you didn't get caught for?",
      "What's the most painful thing you've ever said to someone?",
      "Have you ever flirted with someone just to make someone else jealous?",
      "What's the biggest act of revenge you've carried out?",
      "Have you ever recorded someone without their consent?",
      "What's the most inappropriate thought you've had during a serious moment?",
      "Have you ever lied about your feelings to protect yourself?",
      "What's the worst thing you've done at a family gathering?",
      "Have you ever hit someone in anger?",
      "What's the most humiliating thing a partner has done to you?",
      "Have you ever kept something valuable that wasn't yours?",
      "What's the biggest lie you've told yourself?",
      "Have you ever betrayed a friend for a romantic partner?",
      "What's the most vindictive thing you've done?",
      "Have you ever shared someone's secret without permission?",
      "What's the most reckless financial decision you've made?",
      "Have you ever purposely ignored someone who needed you?",
      "What's the worst thing you've done at a workplace?",
      "Have you ever encouraged someone to do something you knew was bad for them?",
      "What's the most possessive thing you've done in a relationship?",
      "Have you ever lied to a doctor?",
      "What's the most selfish reason you've stayed in a relationship?",
      "Have you ever used emotional blackmail?",
      "What's the most reckless thing you've done with someone else's property?",
      "Have you ever hidden your true self to fit in?",
      "What's the most manipulative thing you've done?",
      "Have you ever taken advantage of someone's vulnerability?",
      "What's the worst decision you've made while emotional?",
      "Have you ever broken a promise that mattered?",
      "What's the most hypocritical thing you've done?",
      "Have you ever lied about your mental health?",
      "What's the most insensitive thing you've said to someone grieving?",
      "Have you ever deliberately embarrassed someone in public?",
      "What's the darkest thing you've searched for online?",
      "Have you ever made someone feel worthless intentionally?",
      "What's the most dishonest thing you've done in a relationship?",
      "Have you ever gatekept an opportunity from someone?",
      "What's the most cowardly thing you've ever done?",
      "Have you ever pretended not to see someone who needed help?",
      "What's the most selfish thing you've done in a group project?",
      "Have you ever lied about your accomplishments?",
      "What's the most childish thing you've done as an adult?",
      "Have you ever secretly been glad about someone's misfortune?",
      "What's the biggest grudge you're still holding?",
      "Have you ever thrown someone under the bus?",
      "What's the most entitled thing you've ever done?",
      "Have you ever faked an emotion to get what you want?",
      "What's the most passive-aggressive thing you've done?",
      "Have you ever judged someone harshly for something you also do?",
      "What's the most controlling thing you've done in a relationship?",
      "Have you ever taken credit for someone else's work?",
      "What's the most immature way you've handled rejection?",
    ],
    extreme: [
      "What's the darkest thought you've ever had?",
      "What illegal thing have you done that you got away with?",
      "Who in this room would you swap lives with and why?",
      "What is your most controversial opinion?",
      "What have you done that you'll take to your grave?",
      "What's the worst thing you've ever done to someone who trusted you?",
      "Have you ever seriously considered hurting yourself or someone else?",
      "What's the most morally bankrupt thing you've ever done?",
      "What secret would destroy your family if it came out?",
      "What's the most depraved thing you've ever witnessed?",
      "Have you ever been in love with someone you shouldn't have?",
      "What's the most dangerous thing you've done that nobody knows about?",
      "What's the most unforgivable thing you've done?",
      "Have you ever committed a crime you deeply regret?",
      "What's the most shameful thing you've done for sexual gratification?",
      "What's the most violent thought you've had about someone?",
      "Have you ever seriously betrayed someone who loved you?",
      "What's the darkest period of your life that nobody knows about?",
      "What's the most extreme thing you'd change about your past?",
      "Have you ever been involved in something that could have killed someone?",
      "What's the most taboo desire you have?",
      "What's the worst thing you've ever done to a family member?",
      "Have you ever faked a serious illness or injury?",
      "What's the most psychopathic thought you've ever had?",
      "What secret are you taking to your grave no matter what?",
      "Have you ever wished someone dead?",
      "What's the most sadistic thing you've found pleasure in?",
      "What's the worst thing you've done and felt no remorse for?",
      "Have you ever manipulated someone into a sexual situation?",
      "What's the most life-ruining secret you know about someone else?",
      "What's the darkest fantasy you've never told anyone?",
      "Have you ever done something unforgivable to a child?",
      "What's the most evil thing you've considered doing?",
      "What's the worst thing you've ever gotten away with?",
      "Have you ever been attracted to someone you know is dangerous?",
      "What's the most illegal thing you would do if there were zero consequences?",
      "What's the most cruel thing you've ever said to a child?",
      "Have you ever sabotaged someone's relationship intentionally?",
      "What's the most degrading thing you've ever done for money?",
      "What's the most disturbing thing you've ever seen online?",
      "Have you ever seriously contemplated suicide?",
      "What's the most unforgivable thing someone has done to you?",
      "What's the darkest family secret you know?",
      "Have you ever intentionally ruined someone's life?",
      "What's the most shameful addiction you've had?",
      "What's the worst thing you've done while under the influence?",
      "Have you ever stolen from a vulnerable person?",
      "What's the most sociopathic thing you've done with zero guilt?",
      "What's the most extreme risk you've taken with your life?",
      "Have you ever been involved in a cover-up?",
      "What's the most depraved fantasy you've acted on?",
      "What's the worst thing you've done to someone who was already down?",
      "Have you ever lied about something that sent someone to jail or got them fired?",
      "What's the most disgusting habit you've hidden from everyone?",
      "What's the darkest thought you've had about someone in this room?",
      "Have you ever done something sexual that you're deeply ashamed of?",
      "What's the most nihilistic belief you hold?",
      "What's the worst thing you've done and blamed on someone else?",
      "Have you ever been cruel to an animal?",
      "What's the most disturbing thing you find attractive?",
      "What's the most unethical experiment you'd run if you could?",
      "Have you ever set something on fire intentionally?",
      "What's the most misanthropic thought you've had?",
      "What's the most self-destructive thing you've ever done?",
      "Have you ever intentionally gotten someone addicted to something?",
      "What's the worst thing you've done for revenge?",
      "What's the most unhinged thing you've done when nobody was watching?",
      "Have you ever had thoughts about harming a family member?",
      "What's the most financially ruinous secret you're hiding?",
      "What's the most humiliating thing you'd do for a million dollars?",
      "Have you ever groomed or been groomed by someone?",
      "What's the most extreme thing you believe that would get you canceled?",
      "What's the worst thing you've witnessed and done nothing about?",
      "Have you ever had a sexual thought about a family member?",
      "What's the most dangerous person you've been involved with?",
      "What's the most reckless thing you've done with someone else's life?",
      "Have you ever purposely inflicted emotional trauma on someone?",
      "What's the darkest corner of the internet you've explored?",
      "What's the most illegal thing you'd do for someone you love?",
      "Have you ever had a near-death experience you caused yourself?",
      "What's the most vile thing you've ever said in anger?",
      "What's the most horrific thing you've laughed at?",
      "Have you ever taken pleasure in someone else's pain?",
      "What's the most extreme secret you've kept from your therapist?",
      "What's the worst thing you've done to your own body?",
      "Have you ever manipulated someone into ending a relationship?",
      "What's the most unhinged thing you believe?",
      "What's the most unforgivable mistake you've made as a parent or guardian?",
      "Have you ever been present during a crime and done nothing?",
      "What's the most depraved thing you've done out of boredom?",
      "What's the darkest joke you genuinely find funny?",
      "Have you ever ruined someone's reputation intentionally?",
      "What's the most extreme act of selfishness you've committed?",
      "What's the worst thing you've done while everyone was asleep?",
      "Have you ever fantasized about running away from everything?",
      "What's the most disturbing thing you've found attractive in a partner?",
      "What's the most taboo thing you've ever tried?",
      "What's the most nihilistic thing you've ever done?",
      "What's the most harmful lie you've told that people still believe?",
      "What's the darkest thing you've ever written or created?",
    ],
  },
  dare: {
    easy: [
      "Do your best impression of another player.",
      "Talk in an accent for the next 3 rounds.",
      "Sing the chorus of your least favorite song.",
      "Do 10 pushups right now.",
      "Speak in rhymes for the next 2 minutes.",
      "Do your best celebrity impression.",
      "Act like a chicken for 30 seconds.",
      "Do a dramatic reading of the last text you sent.",
      "Spin around 10 times and try to walk in a straight line.",
      "Say tongue twisters 5 times fast.",
      "Do an impression of a cat for 15 seconds.",
      "Mime brushing your teeth for 30 seconds.",
      "Do 20 jumping jacks.",
      "Speak like a robot for the next minute.",
      "Do your best dinosaur roar.",
      "Hold a plank for 20 seconds.",
      "Sing everything you say for the next 2 minutes.",
      "Do your best baby voice for one minute.",
      "Hop on one foot for 30 seconds.",
      "Make fish faces for 10 seconds straight.",
      "Do an impression of a monkey.",
      "Stand up and spin until you're dizzy.",
      "Speak only in questions for the next minute.",
      "Do your best robot dance.",
      "Mime taking a selfie with an imaginary camera.",
      "Act like a dog for 20 seconds.",
      "Do the floss dance right now.",
      "Say the alphabet backwards.",
      "Do 5 burpees.",
      "Talk without closing your mouth for 15 seconds.",
      "Do an impression of a penguin walking.",
      "Sing 'Happy Birthday' in a whisper.",
      "Do your best superhero pose and hold it for 10 seconds.",
      "Mime climbing a mountain for 30 seconds.",
      "Speak in a whisper for the next 2 minutes.",
      "Do 15 high knees.",
      "Act like you're walking on the moon.",
      "Do your best old person impression.",
      "Make a funny face and hold it for 10 seconds.",
      "Jump up and down 20 times.",
      "Talk like a pirate for the next minute.",
      "Do your best sneeze impression.",
      "Mime eating a giant sandwich.",
      "Hop like a bunny around the room.",
      "Do your best opera singer impression.",
      "Stand on one leg with your eyes closed for 15 seconds.",
      "Speak only in movie quotes for the next minute.",
      "Do 10 air squats.",
      "Mime brushing your hair with an imaginary brush.",
      "Act like a snake for 15 seconds.",
      "Do your best scarecrow impression.",
      "Waddle like a duck across the room.",
      "Keep a straight face while everyone tries to make you laugh.",
      "Do your best zombie walk.",
      "Mime rowing a boat for 20 seconds.",
      "Speak in a British accent for the next minute.",
      "Do 10 lunges.",
      "Act like you're surfing.",
      "Do your best model walk across the room.",
      "Mime blowing out birthday candles.",
      "Quack like a duck for 15 seconds.",
      "Do your best Elvis impression.",
      "Hop backwards across the room.",
      "Speak with your tongue sticking out for 30 seconds.",
      "Do 10 toe touches.",
      "Mime playing the drums for 20 seconds.",
      "Act like a statue for 15 seconds.",
      "Do your best cowboy impression.",
      "Spin in a circle 5 times and touch your nose.",
      "Mime playing soccer.",
      "Do 5 tuck jumps.",
      "Act like a frog for 15 seconds.",
      "Talk in a French accent for the next minute.",
      "Do your best robot voice for 30 seconds.",
      "Mime conducting an orchestra.",
      "Skip across the room and back.",
      "Do your best ghost impression.",
      "Stand up and touch your toes 10 times.",
      "Mime opening a heavy door.",
      "Act like a slow-motion video for 15 seconds.",
      "Do your best alien impression.",
      "Walk like a crab across the room.",
      "Speak without moving your lips for 30 seconds.",
      "Do 10 star jumps.",
      "Mime fishing and catching a big fish.",
      "Act like you're a king or queen on a throne.",
      "Do your best mime trapped in a box.",
      "Hum a song and let others guess it.",
      "Do 5 pushups with claps.",
      "Mime putting on makeup or shaving.",
      "Act like a tree blowing in the wind.",
      "Do your best baby crawl across the room.",
      "Speak only in song lyrics for one minute.",
      "Do a victory dance right now.",
      "Mime playing guitar like a rock star.",
      "Wag your tail like a happy dog for 10 seconds.",
      "Do your best horse gallop.",
      "Act like you're walking through deep snow.",
      "Mime being a statue in a museum.",
      "Talk like a news anchor for the next minute.",
    ],
    medium: [
      "Let another player go through your phone for 30 seconds.",
      "Post an embarrassing selfie on your story.",
      "Do a dramatic reading of the last text you received.",
      "Call a random contact and sing them Happy Birthday.",
      "Let the group pick your next text to send to anyone.",
      "Show your last 5 photos to the group.",
      "Let someone send a text from your phone.",
      "Do a prank call and put it on speaker.",
      "Post 'I pick my nose' as your status for 1 hour.",
      "Let the group go through your search history for 30 seconds.",
      "Send a voice note to someone saying what the group decides.",
      "Do a TikTok dance and let someone record it.",
      "Show the group your most used emojis.",
      "Let someone write on your arm with a marker.",
      "Post an embarrassing childhood photo on your story.",
      "Call a friend and tell them you're moving to another country.",
      "Send a random emoji to your last 5 contacts.",
      "Do a dramatic reenactment of a movie scene.",
      "Let the group choose your profile picture for 24 hours.",
      "Show your screen time breakdown to everyone.",
      "Call your mom and tell her you love her in a weird voice.",
      "Post a video of yourself doing a silly dance.",
      "Let someone write a caption on your Instagram post.",
      "Read the last DM you sent out loud.",
      "Do a voice impression of another player for 1 minute.",
      "Send 'I believe in aliens' as a tweet or status.",
      "Show your most recent Amazon purchase.",
      "Let the group rate your last selfie out loud.",
      "Do an accent of the group's choice for 3 rounds.",
      "Send a message to your ex saying something the group writes.",
      "Post a status that says 'I owe someone an apology' and leave it.",
      "Let someone draw on your face with a pen.",
      "Show the group your most embarrassing photo.",
      "Send a risky text to someone the group picks.",
      "Do a dramatic reading of a children's book.",
      "Call a pizza place and ask if they sell sushi.",
      "Post a picture of your current outfit and ask for ratings.",
      "Let the group pick an emoji for your bio.",
      "Show your top 5 most contacted people.",
      "Send a random contact 'Guess what?' and nothing else.",
      "Do a voice note apology to someone you haven't talked to in a while.",
      "Post a mysterious quote as your status.",
      "Let someone change one setting on your phone.",
      "Call a friend and speak only in questions.",
      "Show your most liked and least liked Instagram post.",
      "Send a joke to your group chat and rate their response.",
      "Do a dramatic reading of a receipt.",
      "Post a photo of your fridge.",
      "Let the group pick a new contact name for someone in your phone.",
      "Call a store and ask what their return policy is on something weird.",
      "Show your Snapchat or Instagram memories from 3 years ago.",
      "Send a voice message singing a song to a random contact.",
      "Let someone pick a filter for your next selfie.",
      "Post a throwback photo and don't caption it.",
      "Call someone and speak in a different accent the whole time.",
      "Show your last Google search to the group.",
      "Send a risky meme to your family group chat.",
      "Let the group pick a new phone wallpaper for you.",
      "Post a selfie with a funny face and no explanation.",
      "Call a random number and sing the national anthem.",
      "Show the group your most private note or memo.",
      "Send a text to someone saying you're running late to a fake event.",
      "Post 'Hot take incoming' and say something mildly controversial.",
      "Let the group choose a song for you to post on your story.",
      "Call your sibling and tell them you ate their food.",
      "Send a voice note with a made-up conspiracy theory.",
      "Show your friends your most visited websites.",
      "Post a picture of something random in your room.",
      "Let someone add a story to your Instagram or Snapchat.",
      "Call a past teacher and ask them a random question.",
      "Send a text saying 'I know what you did' to a random contact.",
      "Post a status that says you're quitting social media for a month.",
      "Let the group pick a new bio for your profile.",
      "Show your search history from last night.",
      "Call your parents and tell them you're dating someone the group picks.",
      "Send a voice message faking a sneeze to a friend.",
      "Post a video of you trying to juggle.",
      "Let the group choose a song and you have to dance to it.",
      "Show your bank transaction history for the past week.",
      "Call a friend and tell them a fake rumor about yourself.",
      "Send a text asking for relationship advice to a random contact.",
      "Post a cringey throwback photo and tag a friend.",
      "Let someone set a new contact photo for you.",
      "Call a fast food place and ask if they have anything gluten-free for a penguin.",
      "Show the group your Amazon wishlist.",
      "Send a text with only the middle finger emoji to someone.",
      "Post a story of you doing a random act dramatically.",
      "Let the group pick a Halloween costume for you from your closet.",
      "Call an ex and ask them a question the group comes up with.",
      "Send a voice note pretending to be a robot.",
      "Show your YouTube watch history to the group.",
      "Post a status saying you're giving away your belongings.",
      "Let someone take a photo of you in a weird pose and post it.",
      "Call a friend and try to sell them something ridiculous.",
      "Send a text to your crush with a line the group writes.",
      "Show the group your notes app.",
      "Post a video review of your current drink or snack.",
      "Let the group pick a nickname for you to use for the rest of the game.",
      "Send a text to your last contact with a random fact about yourself.",
      "Do a dramatic reading of a random Wikipedia article.",
    ],
    hard: [
      "Let the group DM someone from your Instagram.",
      "Post a video of yourself doing the most embarrassing challenge the group picks.",
      "Call your parents and tell them something the group writes.",
      "Let the group pick your profile picture for 24 hours.",
      "Streak outside and shout 'I love chaos!' at the top of your lungs.",
      "Let the group post anything they want on your social media.",
      "Call a random number and confess a fake crime.",
      "Post 'I have a crush on [friend's name]' as your status.",
      "Let the group go through your phone for 1 minute.",
      "Do a striptease down to your underwear.",
      "Send a text to your boss saying something ridiculous the group writes.",
      "Let the group write a Facebook status on your behalf.",
      "Call your crush and sing them a love song.",
      "Post a photo of yourself with the caption 'New look, who dis?'",
      "Let the group choose an outfit for you to wear for the rest of the day.",
      "Send a risky meme to your work group chat.",
      "Do a dance in a public place (record it).",
      "Let the group pick a tattoo design concept for you.",
      "Call a family member and tell them you're engaged to a random person.",
      "Post an embarrassing video of yourself doing a dare.",
      "Let someone shave a small patch of your hair.",
      "Send a voice message to your ex saying you miss them.",
      "Post a status saying you got fired from your job.",
      "Let the group choose a contact to delete from your phone permanently.",
      "Call a friend and tell them you've been lying to them for years.",
      "Post a photo of your last meal and call it 'art'.",
      "Let the group DM a meme to someone you find attractive.",
      "Do an embarrassing dance in front of a window.",
      "Send a text to your parent saying you failed a class.",
      "Post a video of you doing a weird talent.",
      "Let someone change your social media bio to something embarrassing.",
      "Call a random business and leave a voicemail singing.",
      "Post a status update saying you're joining the circus.",
      "Let the group write a love letter to someone and you have to send it.",
      "Do a handstand against the wall for 30 seconds.",
      "Send a voice message pretending to cry to a friend.",
      "Post a picture of your bedroom and let the group roast it.",
      "Let the group pick a new screensaver for your phone.",
      "Call a friend and tell them you've been abducted by aliens.",
      "Post a story saying you're giving away your phone number to the first 5 DMs.",
      "Let someone pour a glass of water over your head.",
      "Send a text to your landlord saying something ridiculous.",
      "Post a photo of your childhood bedroom.",
      "Let the group pick a new hairdo for you to wear for the rest of the day.",
      "Call a random contact and profess your undying love.",
      "Post a status saying you're moving to a different country.",
      "Let the group write a tweet from your account.",
      "Send a voice note to a group chat saying something absurd.",
      "Do a dramatic reading of your last breakup text.",
      "Post a photo of your wallet or purse contents.",
      "Let the group choose a song for you to perform acapella.",
      "Call a friend and tell them you're pregnant or you got someone pregnant.",
      "Post a status asking for life advice and don't elaborate.",
      "Let someone cover your face in whipped cream.",
      "Send a text to an ex apologizing for something the group picks.",
      "Post a video of you doing a dramatic monologue.",
      "Let the group pick a new name for you on social media.",
      "Call a family member and speak only in movie quotes.",
      "Post a photo of your closet and let the group judge your style.",
      "Let the group pick one item in your room for you to get rid of.",
      "Send a risky photo to a contact the group chooses.",
      "Post a story saying you're running for president.",
      "Let someone write a message on your forehead with lipstick.",
      "Call a friend and say 'I know what you did last summer' in a creepy voice.",
      "Post a status saying you've found religion and tag a friend.",
      "Let the group pick a new hobby for you to take up.",
      "Send a text to three contacts saying 'We need to talk'.",
      "Post a video of you lip-syncing to a dramatic song.",
      "Let someone put your hand in a bowl of cold water and hold it there.",
      "Call a random number and try to sell them a fake product.",
      "Post a status saying you're changing your name by choice.",
      "Let the group choose a position for you to hold for 1 minute.",
      "Send a voice note to your crush singing badly.",
      "Post a photo of your most used app.",
      "Let the group pick a dare for you to do tomorrow.",
      "Call a family member and confess to something you never did.",
      "Post a story of you doing a terrible magic trick.",
      "Let someone put makeup on you blindfolded.",
      "Send a text to your boss with a random fact about penguins.",
      "Post a status saying you're starting a new career as a clown.",
      "Let the group choose a fake fact about you to post.",
      "Call a friend and have a conversation entirely in questions.",
      "Post a photo of your sock drawer.",
      "Let the group pick a punishment for your next failed dare.",
      "Send a text to a group chat with only random emojis.",
      "Post a video of you trying to breakdance.",
      "Let someone rearrange your furniture while you're blindfolded.",
      "Call a stranger and ask them for relationship advice.",
      "Post a story of you doing a dramatic slow-motion walk.",
      "Let the group choose a new hairstyle for you to try.",
      "Send a voice message to your family group chat doing an impression.",
      "Post a status saying your pet has a secret identity.",
      "Let someone spin you around and you have to walk straight.",
      "Call a friend and tell them you've decided to become a hermit.",
      "Post a video of you reading a children's book in a scary voice.",
      "Let the group pick a song and you have to sing it publicly.",
      "Post a photo of your browser bookmarks for the group to see.",
      "Call a random contact and ask them for life advice on speaker.",
      "Let the group choose a new voicemail greeting for you to record.",
      "Post a status that says you've been living a double life.",
    ],
    extreme: [
      "Let the group DM anyone they want from your Instagram.",
      "Post a video of yourself doing the most embarrassing thing the group can think of.",
      "Call your parents and tell them something scandalous the group writes.",
      "Let the group pick your profile picture and bio for 48 hours.",
      "Run outside and scream something the group chooses.",
      "Let the group post anything they want on your social media for 24 hours.",
      "Call a random number and confess to something illegal.",
      "Post a status saying you're in love with someone the group picks from your contacts.",
      "Let the group go through your entire phone for 3 minutes.",
      "Do a full strip down to your underwear in front of everyone.",
      "Send a voice message to your boss saying you quit in a dramatic way.",
      "Let the group write and send a message to your ex.",
      "Call a random person and sing a song the group picks.",
      "Post a picture of yourself with a caption admitting something embarrassing.",
      "Let the group pick an outfit and you have to wear it outside.",
      "Send a meme to your family group chat that the group picks.",
      "Let the group record a video of you doing a dare and post it.",
      "Call your crush and tell them you've had a crush on them for years.",
      "Post a status saying you're in a cult and tag three friends.",
      "Let someone give you a haircut or shave a part of your body.",
      "Send a voice note to your ex saying you made a huge mistake.",
      "Post a video of you crying on command or trying to.",
      "Let the group pick a contact and you have to block them permanently.",
      "Call your best friend and tell them you've been replaced as a friend.",
      "Post a photo of yourself with the most unflattering angle possible.",
      "Let the group DM a pickup line to someone you know.",
      "Do something embarrassing in public and let the group record it.",
      "Send a text to your last ex saying you still love them.",
      "Post a status saying you're quitting your job with no explanation.",
      "Let the group choose a new name for you to go by for the rest of the week.",
      "Call a random restaurant and order something outrageous.",
      "Post a video of you doing a dramatic breakup scene alone.",
      "Let the group create a fake dating profile for you.",
      "Call a family member and tell them you're in debt the group decides.",
      "Post a story saying you've never showered and see the reactions.",
      "Let someone pour ice water down your back.",
      "Send a text to your boss saying you're not coming in for a weird reason.",
      "Post a status saying you're addicted to something embarrassing.",
      "Let the group pick a dare for you to complete outside right now.",
      "Call an old friend and tell them you've been impersonating them online.",
      "Post a photo of your search history no matter how embarrassing.",
      "Let the group choose a video game character for you to dress up as.",
      "Send a risky text to a group chat the group chooses.",
      "Post a video of you doing a terrible stand-up comedy routine.",
      "Let someone cover your face in food.",
      "Call a random number and try to convince them you're a celebrity.",
      "Post a status saying you've lost your memory and need help.",
      "Let the group pick a contact for you to send a breakup text to.",
      "Do a dare in a public place that the group chooses.",
      "Post a video of you doing a dramatic reading of your own search history.",
      "Let the group choose a new ringtone and set it for your mom's contact.",
      "Call a friend and tell them you've been replaced by an AI.",
      "Post a status saying you've decided to become a minimalist and tag a hoarder friend.",
      "Let the group pick a tattoo design for your imaginary next tattoo.",
      "Send a voice note to your sibling confessing to something you didn't do.",
      "Post a video of you doing a dramatic reading of a breakup letter.",
      "Let someone put your hand in warm water while you're not looking.",
      "Call a family member and tell them you're getting married to a stranger.",
      "Post a status saying you've seen a UFO and tag a local news station.",
      "Let the group choose a contact to send a 'U up?' text to.",
      "Do a challenge the group picks in public and let them film it.",
      "Post a video of you doing a bad job at a simple task dramatically.",
      "Let the group choose a new aesthetic for your entire social media.",
      "Call a random number and tell them they've won a fake contest.",
      "Post a status saying you're selling all your belongings and moving.",
      "Let the group pick a contact and you have to flirt with them badly.",
      "Send a voice note to your ex pretending to be a detective.",
      "Post a video of you eating something the group picks in a weird way.",
      "Let the group post a cringey meme from your account.",
      "Call your parents and tell them you've been lying about your entire life.",
      "Post a status saying you're in witness protection.",
      "Let the group pick your next Instagram caption for a random photo.",
      "Send a text to someone you barely know saying you miss them.",
      "Post a video of you performing a dramatic monologue from a movie.",
      "Let someone apply a temporary tattoo on your face.",
      "Call a friend and tell them you're actually a spy.",
      "Post a status saying you're retiring from social media forever.",
      "Let the group pick a contact for you to send a voice note to confessing love.",
      "Do a public dance challenge that the group picks.",
      "Post a video of you lip-syncing to a love song and send it to someone.",
      "Let the group pick a new bio for you that's extremely embarrassing.",
      "Call a random number and sing opera or rap badly.",
      "Post a status saying you've cloned your pet and tag a scientist.",
      "Let the group choose a contact to send 'I'm outside' to at 3 AM.",
      "Send a voice message to your crush pretending to be someone else.",
      "Post a video of you trying to do magic tricks badly.",
      "Let the group pick a contact to send a meme that makes no sense.",
      "Call your mom and tell her you're in jail.",
      "Post a status saying you've invented something ridiculous.",
      "Let the group pick a dare you have to do every day for a week.",
      "Send a risky voice note to a random contact.",
      "Post a video of you doing a dramatic interpretation of a delivery instructions.",
      "Let the group choose a contact to send a puzzle or riddle to.",
      "Call a family member and tell them you've changed your name.",
      "Post a status saying you're running away to join the circus.",
      "Let the group pick a person from your contacts to send a strange gift idea to.",
      "Send a text to your most recent contact saying something outrageous.",
      "Post a video of you admitting something embarrassing loudly.",
      "Call a random number and pretend to be a detective investigating them.",
      "Post a status saying you've been kidnapped and need 100 likes for release.",
    ],
  },
};

function getRandomContent(type, difficulty) {
  const bank = DATA[type][difficulty];
  const available = bank.filter((_, i) => !state.usedContent.includes(`${type}-${difficulty}-${i}`));
  if (available.length === 0) {
    state.usedContent = [];
  }
  const usable = available.length === 0 ? bank : available;
  const idx = Math.floor(Math.random() * usable.length);
  const globalIdx = bank.indexOf(usable[idx]);
  state.usedContent.push(`${type}-${difficulty}-${globalIdx}`);
  return usable[idx];
}

// ===== PLAYER MANAGEMENT =====
function addPlayer() {
  const name = playerInput.value.trim();
  if (!name) return;
  if (state.players.length >= 12) { alert('Max 12 players!'); return; }
  if (state.players.some(p => p.toLowerCase() === name.toLowerCase())) { alert('Name already exists!'); return; }
  state.players.push(name);
  playerInput.value = '';
  playerInput.focus();
  renderPlayerList();
}

function removePlayer(index) {
  state.players.splice(index, 1);
  renderPlayerList();
}

function renderPlayerList() {
  playerList.innerHTML = state.players.map((p, i) =>
    `<li><span class="num">#${i + 1}</span> ${esc(p)}<button class="remove-btn" data-index="${i}">✕</button></li>`
  ).join('');
  playerList.querySelectorAll('.remove-btn').forEach(btn => {
    btn.addEventListener('click', () => removePlayer(parseInt(btn.dataset.index)));
  });
  playerCount.textContent = `${state.players.length} player${state.players.length !== 1 ? 's' : ''}`;
  startBtn.disabled = state.players.length < 2;
}

function esc(str) {
  const d = document.createElement('div');
  d.textContent = str;
  return d.innerHTML;
}

// ===== START / RESET =====
function startGame() {
  if (state.players.length < 2) return;
  state.gameStarted = true;
  state.usedContent = [];
  setup.classList.add('hidden');
  game.classList.remove('hidden');
  renderArena();
}

function resetGame() {
  state.players = [];
  state.selectedPlayerIndex = -1;
  state.currentRotation = 0;
  state.isSpinning = false;
  state.isLoading = false;
  state.gameStarted = false;
  state.usedContent = [];
  bottle.style.transition = 'none';
  bottle.style.transform = 'translate(-50%, -50%) rotate(0deg)';
  void bottle.offsetHeight;
  bottle.style.transition = '';
  renderPlayerList();
  selectedPlayerDisplay.textContent = '—';
  contentDisplay.innerHTML = '<span class="placeholder">Spin the bottle & pick a player first!</span>';
  contentDisplay.classList.remove('active');
  loadingIndicator.classList.add('hidden');
  game.classList.add('hidden');
  setup.classList.remove('hidden');
}

function goBackToSetup() {
  state.gameStarted = false;
  game.classList.add('hidden');
  setup.classList.remove('hidden');
}

// ===== ARENA =====
function renderArena() {
  playersContainer.innerHTML = '';
  selectedPlayerDisplay.textContent = '—';
  contentDisplay.innerHTML = '<span class="placeholder">Spin the bottle & pick a player first!</span>';
  contentDisplay.classList.remove('active');
  state.selectedPlayerIndex = -1;

  const rect = arena.getBoundingClientRect();
  const size = Math.min(rect.width, rect.height);
  const radius = size * 0.35;
  const n = state.players.length;

  state.players.forEach((name, i) => {
    const el = document.createElement('div');
    el.className = 'player-tag';
    el.dataset.index = i;
    el.innerHTML = `<span class="player-tag-inner"><span class="num">#${i + 1}</span>${esc(name)}</span>`;

    const angle = (i / n) * 360 - 90;
    const rad = (angle * Math.PI) / 180;
    const tx = Math.cos(rad) * radius;
    const ty = Math.sin(rad) * radius;

    el.style.transform = `translate(-50%, -50%) translate(${tx}px, ${ty}px) scale(0)`;
    el.style.opacity = '0';
    playersContainer.appendChild(el);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        el.style.transform = `translate(-50%, -50%) translate(${tx}px, ${ty}px) scale(1)`;
        el.style.opacity = '1';
      });
    });
  });
}

function highlightPlayer(index) {
  $$('.player-tag').forEach(el => el.classList.remove('selected'));
  const tag = document.querySelector(`.player-tag[data-index="${index}"]`);
  if (tag) {
    tag.classList.add('selected');
    tag.style.transform = tag.style.transform;
  }
}

// ===== BOTTLE SPIN =====
function spinBottle() {
  if (state.isSpinning) return;
  if (state.players.length < 2) return;

  state.isSpinning = true;
  spinBtn.disabled = true;
  truthBtn.disabled = true;
  dareBtn.disabled = true;
  selectedPlayerDisplay.textContent = '🌀 Spinning...';
  contentDisplay.innerHTML = '<span class="placeholder">Spinning the bottle...</span>';
  contentDisplay.classList.remove('active');
  loadingIndicator.classList.add('hidden');

  const n = state.players.length;
  const segment = 360 / n;
  const targetIndex = Math.floor(Math.random() * n);
  const targetAngle = targetIndex * segment;
  const fullSpins = 360 * (5 + Math.floor(Math.random() * 3));

  state.currentRotation += fullSpins + targetAngle;
  state.selectedPlayerIndex = targetIndex;

  bottle.style.transform = `translate(-50%, -50%) rotate(${state.currentRotation}deg)`;

  setTimeout(() => {
    const playerName = state.players[targetIndex];
    selectedPlayerDisplay.textContent = `🎯 ${esc(playerName)}`;
    highlightPlayer(targetIndex);

    state.isSpinning = false;
    spinBtn.disabled = false;
    truthBtn.disabled = false;
    dareBtn.disabled = false;
  }, 4000);
}

// ===== CONTENT GENERATION =====
function generateContent(type) {
  if (state.selectedPlayerIndex < 0) {
    contentDisplay.innerHTML = '<span class="placeholder">Spin the bottle first! 🍾</span>';
    return;
  }
  if (state.isLoading) return;

  state.isLoading = true;
  loadingIndicator.classList.remove('hidden');
  contentDisplay.innerHTML = '';
  truthBtn.disabled = true;
  dareBtn.disabled = true;

  const difficulty = difficultySelect.value;
  const playerName = state.players[state.selectedPlayerIndex];

  setTimeout(() => {
    const text = getRandomContent(type, difficulty);
    const label = type === 'truth' ? '🤫 TRUTH' : '💪 DARE';
    const color = type === 'truth' ? '#0044ff' : '#ff0044';
    contentDisplay.innerHTML = `<span style="display:block;font-size:0.75rem;letter-spacing:2px;color:${color};margin-bottom:8px">${label} · ${difficulty.toUpperCase()} · ${esc(playerName)}</span>${esc(text)}`;
    contentDisplay.classList.add('active');

    state.isLoading = false;
    loadingIndicator.classList.add('hidden');
    truthBtn.disabled = false;
    dareBtn.disabled = false;
  }, 400);
}

// ===== EVENTS =====
playerInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') addPlayer(); });
addBtn.addEventListener('click', addPlayer);
startBtn.addEventListener('click', startGame);
spinBtn.addEventListener('click', spinBottle);
truthBtn.addEventListener('click', () => generateContent('truth'));
dareBtn.addEventListener('click', () => generateContent('dare'));
resetBtn.addEventListener('click', resetGame);
backBtn.addEventListener('click', goBackToSetup);

let resizeTimeout;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimeout);
  resizeTimeout = setTimeout(() => { if (state.gameStarted) renderArena(); }, 200);
});

renderPlayerList();
