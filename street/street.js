'use strict';
const creators={"p1":{"bv":"BV1uhNQ6rE5T","author":"Mobius1996","date":"2026-07-16","title":"4K | 60FPS | 武汉 | 武汉大学 | 沉浸式步行 | 原声（上集）","kind":"步行上集","where":"牌坊、自强大道、万林、老斋舍、樱顶、九一二","link":"https://www.bilibili.com/video/BV1uhNQ6rE5T/?p=1&","length":2643.84,"part":1},"p2":{"bv":"BV1uhNQ6rE5T","author":"Mobius1996","date":"2026-07-16","title":"4K | 60FPS | 武汉 | 武汉大学 | 沉浸式步行 | 原声（下集）","kind":"步行下集","where":"看台与行政楼、人文路、湖滨路、凌波门和东湖绿道","link":"https://www.bilibili.com/video/BV1uhNQ6rE5T/?p=2&","length":2515.01,"part":2},"spring":{"bv":"BV1PYXNBDEgz","author":"潘春旭教授","date":"2026-03-27","title":"樱白如雪。。2026-3-27，武汉大学樱花盛开","kind":"春日实拍","where":"行政楼的春季视线、樱花大道的树冠与坡面","link":"https://www.bilibili.com/video/BV1PYXNBDEgz/?","length":238.7,"part":1},"guide":{"bv":"BV1zGN96aEAN","author":"果爸爱旅行","date":"2026-07-14","title":"来武汉大学就按这个路线逛，武大学生告诉我的。","kind":"校园导览","where":"牌坊背面、宋卿体育馆、斋舍红窗、凌波门栈桥","link":"https://www.bilibili.com/video/BV1zGN96aEAN/?","length":398.43,"part":1},"ride":{"bv":"BV1TYUTB9ECt","author":"八一路299号秋日爱好者","date":"2025-11-24","title":"武大校园秋日骑行🍂｜4K 60FPS","kind":"秋日骑行","where":"湖滨路进入樱花大道的路口顺序、落叶后的空间关系、牌坊","link":"https://www.bilibili.com/video/BV1TYUTB9ECt/?","length":2296.97,"part":1},"sky":{"bv":"BV1tZxnzsErJ","author":"Frozen影像","date":"2025-10-04","title":"航拍武汉大学一镜到底，解说导游不迷路","kind":"暮色航拍","where":"樱顶、九一二和行政楼的相对位置","link":"https://www.bilibili.com/video/BV1tZxnzsErJ/?","length":135.44,"part":1},"vr":{"bv":"BV1Gk4y1t7Rc","author":"maojie90","date":"2023-03-20","title":"2023 VR全景视频  武汉大学樱花漫游","kind":"樱季全景","where":"可转动的固定取景点，主要用于核对前后左右的空间关系","link":"https://www.bilibili.com/video/BV1Gk4y1t7Rc/?","length":392.63,"part":1},"oldride":{"bv":"BV1aB4y1W74m","author":"薄命绅士小汗","date":"2022-06-29","title":"【毕业纪念】一镜到底的武汉大学骑行绕路指南","kind":"早年骑行","where":"由西向东看樱花大道的树荫与路口，仅作早年对照","link":"https://www.bilibili.com/video/BV1aB4y1W74m/?","length":2520.47,"part":1}},
zones=[["九一二与行政楼","操场与行政楼",86,19],["湖滨路口","湖滨路口",201,295],["樱花大道","樱花大道",-16,213],["老斋舍","老斋舍",-157,199],["樱顶与老图","樱顶与老图",-174,273],["牌坊与自强大道","牌坊",-701,-477],["万林与桂园","万林",-242,-105],["人文路与湖滨","人文路",171,115],["凌波门与东湖","凌波门",489,594]],
items=[{"g":0,"k":"p2","t":16,"title":"从跑道望向行政楼","note":"正中是券洞与交错的石阶，往上才是楼前道路。两侧树冠遮住了部分附楼，台阶和主楼之间仍留有清楚的视线。","film":25,"rot":null,"url":"https://www.bilibili.com/video/BV1uhNQ6rE5T/?p=2&t=16","id":1,"img":"p2-16"},{"g":0,"k":"spring","t":4,"title":"花季里的正立面","note":"从操场另一侧看，中央阶梯在主入口正下方。山林高出屋脊，附楼的绿瓦从两侧树冠间露出。","film":25,"rot":null,"url":"https://www.bilibili.com/video/BV1PYXNBDEgz/?t=4","id":2,"img":"spring-4"},{"g":0,"k":"vr","t":196,"title":"从上方环视看台","note":"面向行政楼，沿着石栏杆看向两侧，再转身看整片跑道。全景里的操场颜色受季节和光线影响。","film":23,"rot":[0.811,-7],"url":"https://www.bilibili.com/video/BV1Gk4y1t7Rc/?t=196","id":3,"img":"vr-196"},{"g":0,"k":"p2","t":42,"title":"看台的第一层转角","note":"石栏紧贴跑道弯道，上行台阶在右侧折转。正面看似相连的两层石墙，中间实际有一道小平台。","film":25,"rot":null,"url":"https://www.bilibili.com/video/BV1uhNQ6rE5T/?p=2&t=42","id":4,"img":"p2-42"},{"g":0,"k":"p2","t":60,"title":"石墙与阶梯的接缝","note":"不规则石块之间有浅色勾缝。上层石阶靠墙爬升，另一侧的平台可以通向林荫。","film":25,"rot":null,"url":"https://www.bilibili.com/video/BV1uhNQ6rE5T/?p=2&t=60","id":5,"img":"p2-60"},{"g":0,"k":"p2","t":95,"title":"从楼前回看跑道","note":"左侧道路和右侧跑道之间隔着栏杆、上层挡墙与下层步道。低空掠过时，这里的高差很显眼。","film":25,"rot":null,"url":"https://www.bilibili.com/video/BV1uhNQ6rE5T/?p=2&t=95","id":6,"img":"p2-95"},{"g":0,"k":"p2","t":134,"title":"正门台阶与附楼","note":"沿车道望过去，右侧是贴近路面的主楼台阶，前方有带圆顶的附楼。路对面是石栏和看台。","film":25,"rot":null,"url":"https://www.bilibili.com/video/BV1uhNQ6rE5T/?p=2&t=134","id":7,"img":"p2-134"},{"g":0,"k":"p1","t":2538,"title":"九一二入口的视线","note":"从入口沿跑道看向对面，行政楼落在两侧树带之间。这个距离最适合判断楼体占据了多宽的视野。","film":23,"rot":null,"url":"https://www.bilibili.com/video/BV1uhNQ6rE5T/?p=1&t=2538","id":8,"img":"p1-2538"},{"g":0,"k":"sky","t":84,"title":"从高处看操场两侧","note":"远端是行政楼，树带沿着操场的长边延伸。灯光可以帮助分辨跑道轮廓，草皮色彩以日间实拍为准。","film":23,"rot":null,"url":"https://www.bilibili.com/video/BV1tZxnzsErJ/?t=84","id":9,"img":"sky-84"},{"g":0,"k":"sky","t":129,"title":"越过屋脊回望九一二","note":"主楼屋脊在画面正中，附楼分列两边。对照前一张，能从相反方向检查操场的长轴。","film":29,"rot":null,"url":"https://www.bilibili.com/video/BV1tZxnzsErJ/?t=129","id":10,"img":"sky-129"},{"g":1,"k":"ride","t":834.3,"title":"路牌上的两个岔口","note":"沿湖滨路前进，先遇到通往樱园北路的右转口，再到人文路与樱花大道的分岔。看清两个右转口的先后，才能还原进樱园的走向。","film":null,"rot":null,"url":"https://www.bilibili.com/video/BV1TYUTB9ECt/?t=834","id":11,"img":"ride-834.3"},{"g":1,"k":"ride","t":852,"title":"第一处右转口","note":"前方建筑的山墙靠近路口，右侧人行道在树后折过去。骑手继续直行，尚未进入樱花大道。","film":null,"rot":null,"url":"https://www.bilibili.com/video/BV1TYUTB9ECt/?t=852","id":12,"img":"ride-852"},{"g":1,"k":"ride","t":877,"title":"第二处路口的石球","note":"路边有一排石球，沿着右侧转弯可进入樱花大道。点“播放片段”能跟着骑手看完整个转向。","film":null,"rot":null,"url":"https://www.bilibili.com/video/BV1TYUTB9ECt/?t=877","id":13,"img":"ride-877"},{"g":1,"k":"ride","t":884,"title":"转过隔离桩","note":"越过短桩后，道路向右弯，左侧的人行道和右侧的坡地开始分开。","film":37,"rot":null,"url":"https://www.bilibili.com/video/BV1TYUTB9ECt/?t=884","id":14,"img":"ride-884"},{"g":1,"k":"ride","t":896,"title":"转弯后的白色路牌","note":"左侧能看到樱花大道路牌，右侧绿篱沿挡墙前伸。继续往前，老斋舍会出现在右手边。","film":37,"rot":null,"url":"https://www.bilibili.com/video/BV1TYUTB9ECt/?t=896","id":15,"img":"ride-896"},{"g":1,"k":"oldride","t":286,"title":"从相反方向驶出","note":"这段早年的骑行从樱花大道往外走。可以对照尽头的隔离桩和对面台阶，路面细节以近年的镜头为准。","film":null,"rot":null,"url":"https://www.bilibili.com/video/BV1aB4y1W74m/?t=286","id":16,"img":"oldride-286"},{"g":2,"k":"spring","t":112,"title":"花枝下的路牌","note":"树枝从白底路牌上方横过，花色偏白，背后的深色树冠让枝条轮廓更清楚。","film":41,"rot":null,"url":"https://www.bilibili.com/video/BV1PYXNBDEgz/?t=112","id":17,"img":"spring-112"},{"g":2,"k":"ride","t":933,"title":"道路与斋舍的高差","note":"沿道路向西，右手的石墙托着绿篱和斜坡。建筑底部比车道高，抬眼才会看到窗户。","film":39,"rot":null,"url":"https://www.bilibili.com/video/BV1TYUTB9ECt/?t=933","id":18,"img":"ride-933"},{"g":2,"k":"ride","t":980,"title":"落叶后露出的坡面","note":"一侧是常绿的大树，另一侧是带支撑的落叶树。道路两边的树高、树种和密度有明显差别。","film":41,"rot":null,"url":"https://www.bilibili.com/video/BV1TYUTB9ECt/?t=980","id":19,"img":"ride-980"},{"g":2,"k":"vr","t":42,"title":"转身看两排树","note":"先看老斋舍这一侧的花树、绿篱和挡墙，再转过半圈看对面的高大乔木。","film":41,"rot":[0.25,10],"url":"https://www.bilibili.com/video/BV1Gk4y1t7Rc/?t=42","id":20,"img":"vr-42"},{"g":2,"k":"spring","t":160,"title":"墙根的窄步道","note":"墙边有一条铺砖的窄路，樱树在靠坡的一侧。低机位看过去，枝条几乎伸到墙边。","film":43,"rot":null,"url":"https://www.bilibili.com/video/BV1PYXNBDEgz/?t=160","id":21,"img":"spring-160"},{"g":2,"k":"p1","t":1192,"title":"林下的分岔路","note":"黄条减速带、青色人行道与路缘在同一画面出现，树干位置也能看清。适合核对近地飞行时的尺度。","film":null,"rot":null,"url":"https://www.bilibili.com/video/BV1uhNQ6rE5T/?p=1&t=1192","id":22,"img":"p1-1192"},{"g":2,"k":"oldride","t":243,"title":"早年夏季的树荫","note":"早期骑行从相反方向经过。靠墙的绿篱在左，浓荫在右。停车与隔离设施会随年份变化。","film":41,"rot":null,"url":"https://www.bilibili.com/video/BV1aB4y1W74m/?t=243","id":23,"img":"oldride-243"},{"g":3,"k":"vr","t":72,"title":"站在百步梯下","note":"抬头能看到券门和出檐，左右转动可沿墙看花树。这个位置适合判断进门前需要抬高多少视角。","film":45,"rot":[0.249,20],"url":"https://www.bilibili.com/video/BV1Gk4y1t7Rc/?t=72","id":24,"img":"vr-72"},{"g":3,"k":"ride","t":1020,"title":"从近处仰望券门","note":"树叶落下后能看清外券、内券与上方圆窗。远端的绿瓦从两重拱之间露出。","film":45,"rot":null,"url":"https://www.bilibili.com/video/BV1TYUTB9ECt/?t=1020","id":25,"img":"ride-1020"},{"g":3,"k":"p1","t":1287,"title":"从路对面看入口","note":"主梯底部接车道，两侧有绿篱和停放车辆的空隙。对面这段距离可以作为转向入门的参照。","film":44,"rot":null,"url":"https://www.bilibili.com/video/BV1uhNQ6rE5T/?p=1&t=1287","id":26,"img":"p1-1287"},{"g":3,"k":"vr","t":85,"title":"门洞内的明暗变化","note":"面前是向上延伸的台阶和红窗。转身能看到明亮的街道，拱下的阴影比出口深得多。","film":47,"rot":[0.279,12],"url":"https://www.bilibili.com/video/BV1Gk4y1t7Rc/?t=85","id":27,"img":"vr-85"},{"g":3,"k":"p1","t":1320,"title":"阶梯之间的小平台","note":"台阶之间留有铺了小方砖的平台，两旁有门洞。一级一级往上看，通道的宽窄也在变化。","film":47,"rot":null,"url":"https://www.bilibili.com/video/BV1uhNQ6rE5T/?p=1&t=1320","id":28,"img":"p1-1320"},{"g":3,"k":"vr","t":97,"title":"红窗之间的天井","note":"抬头看两侧窗扇伸出墙面的距离，向后看连廊底下的拱门，能辨出上下两段楼梯的衔接。","film":49,"rot":[0.293,10],"url":"https://www.bilibili.com/video/BV1Gk4y1t7Rc/?t=97","id":29,"img":"vr-97"},{"g":3,"k":"p1","t":1861,"title":"沿台阶向下回望","note":"下坡视角能同时看到左右红窗、砖墙、过街连廊和券洞。向远处看，树冠就在洞口外侧。","film":49,"rot":null,"url":"https://www.bilibili.com/video/BV1uhNQ6rE5T/?p=1&t=1861","id":30,"img":"p1-1861"},{"g":3,"k":"guide","t":257,"title":"连廊两侧的窗格","note":"正对连廊，左右窗框与墙体交接处很清晰。可用于核对砖墙颜色和红窗的分格。","film":49,"rot":null,"url":"https://www.bilibili.com/video/BV1zGN96aEAN/?t=257","id":31,"img":"guide-257"},{"g":4,"k":"p1","t":1402,"title":"登上樱顶之后","note":"栏墙之间是刚刚经过的阶梯，绿色瓦檐位于台阶上方。平屋顶和小屋檐处在不同高度。","film":67,"rot":null,"url":"https://www.bilibili.com/video/BV1uhNQ6rE5T/?p=1&t=1402","id":32,"img":"p1-1402"},{"g":4,"k":"vr","t":344,"title":"从樱顶望向老图","note":"平台上有多处通向楼梯的绿瓦屋顶。环视可以对照老图、屋顶平台和远处树冠的位置。","film":67,"rot":[0.737,-4],"url":"https://www.bilibili.com/video/BV1Gk4y1t7Rc/?t=344","id":33,"img":"vr-344"},{"g":4,"k":"p1","t":1430,"title":"老图前的铺地","note":"从樱顶看向老图，广场由长条石材铺成。主楼正门、台阶、两侧建筑和树冠都在视野内。","film":51,"rot":null,"url":"https://www.bilibili.com/video/BV1uhNQ6rE5T/?p=1&t=1430","id":34,"img":"p1-1430"},{"g":4,"k":"p1","t":1519,"title":"老图的正门与檐下","note":"近看能辨出柱列、门洞、水平窗格和翘起的屋角。红毯是活动布置。","film":53,"rot":null,"url":"https://www.bilibili.com/video/BV1uhNQ6rE5T/?p=1&t=1519","id":35,"img":"p1-1519"},{"g":4,"k":"p1","t":1535,"title":"广场上的日期线索","note":"展板写着涉外法治学院成立大会。武汉大学报道活动举办于 2026 年 6 月 27 日，这个镜头很可能拍于活动前后。","film":53,"rot":null,"url":"https://www.bilibili.com/video/BV1uhNQ6rE5T/?p=1&t=1535","id":36,"img":"p1-1535"},{"g":4,"k":"sky","t":48,"title":"从高处辨认樱顶轴线","note":"近处是一排斋舍，后面是平台和老图。两旁屋顶分列左右，可用于检查高空镜头里的前后关系。","film":69,"rot":null,"url":"https://www.bilibili.com/video/BV1tZxnzsErJ/?t=48","id":37,"img":"sky-48"},{"g":5,"k":"p1","t":2,"title":"从八一路看牌坊","note":"校名正对进校方向，门前是大块灰色铺石，两侧树冠一直延伸到边柱附近。","film":1,"rot":null,"url":"https://www.bilibili.com/video/BV1uhNQ6rE5T/?p=1&t=2","id":38,"img":"p1-2"},{"g":5,"k":"ride","t":2275,"title":"牌坊的额字和柱脚","note":"斜向视角把三处开间分开，能看清额字方向、绿色顶瓦和外侧柱脚。","film":1,"rot":null,"url":"https://www.bilibili.com/video/BV1TYUTB9ECt/?t=2275","id":39,"img":"ride-2275"},{"g":5,"k":"guide","t":100,"title":"从校内回看牌坊","note":"背面题字从右向左读作“文法理工农医”。可以核对正背两面所用的字样和方向。","film":1,"rot":null,"url":"https://www.bilibili.com/video/BV1zGN96aEAN/?t=100","id":40,"img":"guide-100"},{"g":5,"k":"p1","t":142,"title":"自强大道的步行空间","note":"人行道夹在路边树池与绿化带之间，路缘、护柱和行道树的间隔可作为低空镜头的尺度参照。","film":7,"rot":null,"url":"https://www.bilibili.com/video/BV1uhNQ6rE5T/?p=1&t=142","id":41,"img":"p1-142"},{"g":6,"k":"p1","t":630,"title":"万林的悬挑和大台阶","note":"从台阶下方看，馆体的尖角越过基座，前景的大树遮住一部分外墙。入口广场与道路有高差。","film":17,"rot":null,"url":"https://www.bilibili.com/video/BV1uhNQ6rE5T/?p=1&t=630","id":42,"img":"p1-630"},{"g":6,"k":"p1","t":790,"title":"六一纪念亭内","note":"从红柱旁可以穿过树冠看到后面的楼和停放的车辆，适合判断亭子四周视线的通透程度。","film":null,"rot":null,"url":"https://www.bilibili.com/video/BV1uhNQ6rE5T/?p=1&t=790","id":43,"img":"p1-790"},{"g":6,"k":"guide","t":166,"title":"宋卿体育馆立面","note":"长窗带沿楼身铺开，绿瓦檐下是阴影较深的廊道。正面可以看清入口台阶和开间。","film":null,"rot":null,"url":"https://www.bilibili.com/video/BV1zGN96aEAN/?t=166","id":44,"img":"guide-166"},{"g":6,"k":"sky","t":21,"title":"桂园操场与体育馆","note":"跑道在画面左下，后方能辨出体育馆屋顶。注意这里是桂园操场，与行政楼前的九一二分属两处。","film":null,"rot":null,"url":"https://www.bilibili.com/video/BV1tZxnzsErJ/?t=21","id":45,"img":"sky-21"},{"g":7,"k":"p2","t":238,"title":"行政楼旁的导览牌","note":"导览牌标着行政楼、九一二体育场和万林艺术博物馆等地点，身后是道路和一片树荫。可顺着视频查看九一二东侧的步行空间。","film":null,"rot":null,"url":"https://www.bilibili.com/video/BV1uhNQ6rE5T/?p=2&t=238","id":46,"img":"p2-238"},{"g":7,"k":"p2","t":310,"title":"九一二东侧树带","note":"从人行道向左看，树干之间能看到红色跑道。右侧车道和教学楼之间还有一段绿化。","film":null,"rot":null,"url":"https://www.bilibili.com/video/BV1uhNQ6rE5T/?p=2&t=310","id":47,"img":"p2-310"},{"g":7,"k":"p2","t":452,"title":"新闻与传播学院前的台阶","note":"石阶旁可见新闻与传播学院的标牌，挡墙紧贴路口，林荫道从台阶旁向上延伸。","film":null,"rot":null,"url":"https://www.bilibili.com/video/BV1uhNQ6rE5T/?p=2&t=452","id":48,"img":"p2-452"},{"g":7,"k":"p2","t":559,"title":"湖滨路的上坡方向","note":"路牌、窄步道和向上延伸的车道同时入镜。沿这条路可往湖滨宿舍方向走。","film":null,"rot":null,"url":"https://www.bilibili.com/video/BV1uhNQ6rE5T/?p=2&t=559","id":49,"img":"p2-559"},{"g":7,"k":"p2","t":922,"title":"湖滨宿舍之间","note":"两侧楼体和路缘平行延伸。低层外墙、空调外机和停放的车辆可作为近景细节参考。","film":null,"rot":null,"url":"https://www.bilibili.com/video/BV1uhNQ6rE5T/?p=2&t=922","id":50,"img":"p2-922"},{"g":8,"k":"p2","t":1058,"title":"从校内走向凌波门","note":"门前人行通道被栏杆分隔，前方是有顶棚的出入口。继续播放能看到校门到临湖道路之间的距离。","film":null,"rot":null,"url":"https://www.bilibili.com/video/BV1uhNQ6rE5T/?p=2&t=1058","id":51,"img":"p2-1058"},{"g":8,"k":"p2","t":1107,"title":"过街之后的湖岸","note":"靠湖一侧有滨水护栏和成排行道树。校门与湖水之间还隔着一条路。","film":null,"rot":null,"url":"https://www.bilibili.com/video/BV1uhNQ6rE5T/?p=2&t=1107","id":52,"img":"p2-1107"},{"g":8,"k":"p2","t":1248,"title":"栈桥上的水面视角","note":"窄桥伸入湖面，前方横桥形成交叉。近水视角能看清桥面和水面之间的距离。","film":null,"rot":null,"url":"https://www.bilibili.com/video/BV1uhNQ6rE5T/?p=2&t=1248","id":53,"img":"p2-1248"},{"g":8,"k":"guide","t":373,"title":"从空中辨认栈桥","note":"横向栈桥与岸线之间由窄桥相连，俯视可辨出几处折角，和前一张水面视角互补。","film":null,"rot":null,"url":"https://www.bilibili.com/video/BV1zGN96aEAN/?t=373","id":54,"img":"guide-373"},{"g":8,"k":"p2","t":1866,"title":"沿着东湖绿道前行","note":"树列将车行空间与慢行道分开。湖岸一侧是浅色铺地，右边有连续护栏。","film":null,"rot":null,"url":"https://www.bilibili.com/video/BV1uhNQ6rE5T/?p=2&t=1866","id":55,"img":"p2-1866"}],
photos={"vr-85":"./frames/vr-85.jpg","p2-1866":"./frames/p2-1866.jpg","vr-196":"./frames/vr-196.jpg","p2-60":"./frames/p2-60.jpg","film-67":"./frames/film-67.jpg","p2-922":"./frames/p2-922.jpg","ride-877":"./frames/ride-877.jpg","vr-97":"./frames/vr-97.jpg","p2-310":"./frames/p2-310.jpg","p1-1402":"./frames/p1-1402.jpg","film-49":"./frames/film-49.jpg","vr-344":"./frames/vr-344.jpg","sky-84":"./frames/sky-84.jpg","vr-42":"./frames/vr-42.jpg","film-39":"./frames/film-39.jpg","p2-16":"./frames/p2-16.jpg","p2-559":"./frames/p2-559.jpg","sky-21":"./frames/sky-21.jpg","film-17":"./frames/film-17.jpg","p2-238":"./frames/p2-238.jpg","guide-257":"./frames/guide-257.jpg","film-29":"./frames/film-29.jpg","spring-4":"./frames/spring-4.jpg","p1-1320":"./frames/p1-1320.jpg","ride-2275":"./frames/ride-2275.jpg","ride-980":"./frames/ride-980.jpg","film-25":"./frames/film-25.jpg","p1-1519":"./frames/p1-1519.jpg","p1-1861":"./frames/p1-1861.jpg","ride-1020":"./frames/ride-1020.jpg","film-23":"./frames/film-23.jpg","film-37":"./frames/film-37.jpg","spring-112":"./frames/spring-112.jpg","p1-1535":"./frames/p1-1535.jpg","guide-100":"./frames/guide-100.jpg","p1-1287":"./frames/p1-1287.jpg","ride-896":"./frames/ride-896.jpg","oldride-286":"./frames/oldride-286.jpg","film-47":"./frames/film-47.jpg","film-53":"./frames/film-53.jpg","p1-790":"./frames/p1-790.jpg","guide-166":"./frames/guide-166.jpg","p2-134":"./frames/p2-134.jpg","p1-1430":"./frames/p1-1430.jpg","p2-1107":"./frames/p2-1107.jpg","vr-72":"./frames/vr-72.jpg","sky-48":"./frames/sky-48.jpg","p1-630":"./frames/p1-630.jpg","p1-142":"./frames/p1-142.jpg","guide-373":"./frames/guide-373.jpg","p2-452":"./frames/p2-452.jpg","film-44":"./frames/film-44.jpg","film-7":"./frames/film-7.jpg","p2-42":"./frames/p2-42.jpg","film-45":"./frames/film-45.jpg","film-51":"./frames/film-51.jpg","p2-95":"./frames/p2-95.jpg","spring-160":"./frames/spring-160.jpg","p2-1058":"./frames/p2-1058.jpg","p1-2":"./frames/p1-2.jpg","ride-884":"./frames/ride-884.jpg","oldride-243":"./frames/oldride-243.jpg","ride-834.3":"./frames/ride-834.3.jpg","ride-933":"./frames/ride-933.jpg","film-41":"./frames/film-41.jpg","film-69":"./frames/film-69.jpg","ride-852":"./frames/ride-852.jpg","film-1":"./frames/film-1.jpg","film-43":"./frames/film-43.jpg","p1-1192":"./frames/p1-1192.jpg","p1-2538":"./frames/p1-2538.jpg","p2-1248":"./frames/p2-1248.jpg","sky-129":"./frames/sky-129.jpg"};
const $=id=>document.getElementById(id);
const num=n=>String(Math.floor(n)).padStart(2,'0'), stamp=t=>num(t/60)+':'+num(t%60);
const list=$('list'), player=$('video'), still=$('shot'), panorama=$('pano'),picker=$('area'),vr=$('filterVr'),modal=$('map');
const ctx=panorama.getContext('2d',{alpha:false}),sample=document.createElement('canvas'),out=sample.getContext('2d',{willReadFrequently:true,alpha:false});
let visible=[], spot, filmMode=false, playing=false, focusVR=false, ticket=0, loop=0, pix, yaw=0, pitch=0, drag=null, request=0, raw, projection=null;
const say=info=>{$('load').textContent=info;$('load').hidden=!info};
const degree=Math.PI/180, tau=2*Math.PI, clamp=(a,b,c)=>Math.min(c,Math.max(b,a));
function project(draft=false){
 if(!spot.rot||filmMode||!pix)return;
 const W=draft?384:640,H=W*9/16,sw=sample.width,sh=sample.height;
 if(!projection||projection.yaw!==yaw||projection.pitch!==pitch||projection.W!==W||projection.sw!==sw){
  if(panorama.width!==W){panorama.width=W;panorama.height=H}
  let map=new Int32Array(W*H), fx=new Float32Array(W*H),fy=new Float32Array(W*H);
  const d=2*Math.tan(49*degree)/W, c=Math.cos(pitch),s=Math.sin(pitch);
  for(let y=0,i=0;y<H;y++){
   const r=(H/2-y-.5)*d,z=c-r*s,up=r*c+s;
   for(let x=0;x<W;x++,i++){
    const a=(x+.5-W/2)*d;
    const u=((yaw+Math.atan2(a,z)/tau)%1+1)%1*sw,
     v=clamp((.5-Math.atan2(up,Math.sqrt(a*a+z*z))/Math.PI)*sh,0,sh-1.01);
    map[i]=((v|0)*sw+(u|0))*4;fx[i]=u-(u|0);fy[i]=v-(v|0);
   }
  }
  projection={W,yaw,pitch,map,fx,fy,sw,buf:ctx.createImageData(W,H)};
 }
 const {map,fx,fy,buf}=projection,dst=buf.data,row=sample.width*4;
 for(let i=0,n=0;i<map.length;i++,n+=4){
  let a=map[i],b=(a+4)%row?a+4:a+4-row,dx=fx[i],dy=fy[i];
  for(let c=0;c<3;c++,a++,b++) dst[n+c]=(pix[a]*(1-dx)+pix[b]*dx)*(1-dy)+(pix[a+row]*(1-dx)+pix[b+row]*dx)*dy;
  dst[n+3]=255;
 }
 ctx.putImageData(buf,0,0);
}
function sampleFrame(el){
 let w=el.videoWidth||el.naturalWidth,h=el.videoHeight||el.naturalHeight;
 if(!w||!h)return;
 if(sample.width!==w||sample.height!==h){sample.width=w;sample.height=h}
 out.drawImage(el,0,0);pix=out.getImageData(0,0,w,h).data;project(!!drag)
}
function adjust(turn,up){
 halt();yaw+=turn;pitch=clamp(pitch+up,-1.23,1.23);
 if(!request)request=requestAnimationFrame(()=>{request=0;project(!!drag)})
}
panorama.onpointerdown=e=>{
 if(!spot.rot||e.button!==0||drag)return;
 halt();panorama.setPointerCapture(e.pointerId);drag={id:e.pointerId,x:e.clientX,y:e.clientY}
};
panorama.onpointermove=e=>{
 if(!drag||drag.id!==e.pointerId)return;
 let w=panorama.clientWidth;
 adjust((drag.x-e.clientX)*.32/w,(e.clientY-drag.y)*1.85/w);
 drag.x=e.clientX;drag.y=e.clientY
};
panorama.onlostpointercapture=()=>{drag=null;project()};
$('ccw').onclick=()=>adjust(-.125,0);$('cw').onclick=()=>adjust(.125,0);
$('center').onclick=()=>{halt();yaw=spot.rot[0];pitch=spot.rot[1]*degree;project()};
panorama.onkeydown=e=>{
 let change={ArrowLeft:[-.05,0],ArrowRight:[.05,0],ArrowUp:[0,.14],ArrowDown:[0,-.14]}[e.key];
 if(change){e.preventDefault();e.stopPropagation();adjust(...change)}
 if(e.key==='Home'){e.preventDefault();$('center').click()}
};
const official=$('official');
let spinning=false, spinOffset=0, statusID=0;
function flash(text){
 $('toast').textContent=text;$('toast').hidden=false;
 clearTimeout(statusID);statusID=setTimeout(()=>{$('toast').hidden=true},2400);
}
function halt(){
 cancelAnimationFrame(loop);spinning=false;
 $('sweep').setAttribute('aria-pressed','false');$('sweep').textContent='自动环视';
}
$('sweep').onclick=()=>{
 if(spinning){halt();project();return}
 if(!pix||playing)return;
 spinning=true;
 $('sweep').setAttribute('aria-pressed','true');$('sweep').textContent='停止环视';
 let prev=performance.now();spinOffset=0;
 function next(time){
  if(!spinning||playing||!spot.rot||filmMode)return;
  if(time-prev>32){
   const step=Math.min((time-prev)/30000,.003,1-spinOffset);
   spinOffset+=step;yaw+=step;prev=time;
   if(spinOffset>=1){halt();project();return}
   project(true)
  }
  loop=requestAnimationFrame(next)
 }
 next(prev)
};
function stop(){
 ++ticket;halt();playing=false;drag=null;
 if(raw){raw.onload=raw.onerror=null;raw=null}
 still.onload=still.onerror=null;
 player.onerror=player.onended=player.onloadedmetadata=player.onplaying=player.onwaiting=null;
 if(player.getAttribute('src')){player.pause();player.removeAttribute('src');player.load()}
 official.replaceChildren();official.hidden=true;player.hidden=true;say('');
}
function syncURL(){
 const hash='#'+(focusVR?'vr':picker.value)+'-'+spot.id+(filmMode?'-film':'');
 if(location.hash!==hash){try{history.replaceState(null,'',hash)}catch(e){}}
}
function media(){
 stop();
 const s=spot, isVr=!!s.rot&&!filmMode, v=creators[s.k],now=ticket;
 $('stage').classList.toggle('vertical',s.k==='spring'&&!filmMode);
 panorama.hidden=$('panel').hidden=!isVr;still.hidden=true;
 $('label').hidden=false;$('zoom').hidden=true;
 $('zoom').setAttribute('aria-label',filmMode?'放大成片画面':s.t===834.3?'放大路牌':'放大实拍画面');
 $('zoom').lastElementChild.textContent=s.t===834.3?'放大路牌':'放大';
 $('label').textContent=filmMode?'珞珈春日  /  '+stamp(s.film):(isVr?'360°  ·  拖动环视':v.kind)+'  /  '+stamp(s.t);
 $('compare').hidden=!s.film;
 $('compare').setAttribute('aria-pressed',String(filmMode));
 $('compare').lastElementChild.textContent=filmMode?'返回实拍':'对照成片';
 $('play').lastElementChild.textContent=filmMode?'播放成片':'播放原片';
 const asset=photos[filmMode?'film-'+s.film:s.img];
 const loading=setTimeout(()=>{if(now===ticket&&!playing&&still.hidden&&(!isVr||!pix))say('正在加载画面…')},230);
 function fail(){
  if(now!==ticket||playing)return;
  clearTimeout(loading);$('panel').hidden=true;say('画面加载失败，请重新选择取景点。')
 }
 if(isVr){
  ctx.clearRect(0,0,panorama.width,panorama.height);pix=null;
  yaw=s.rot[0];pitch=s.rot[1]*degree;raw=new Image();
  raw.onload=()=>{if(now!==ticket||playing)return;clearTimeout(loading);try{sampleFrame(raw);say('')}catch(e){fail()}};
  raw.onerror=fail;raw.src=asset;
 }else{
  still.alt=filmMode?'《珞珈春日》同一地标的三维渲染':s.title;
  still.onload=()=>{if(now===ticket&&!playing){clearTimeout(loading);still.hidden=false;$('zoom').hidden=false;say('')}};
  still.onerror=fail;still.src=asset;
 }
 const extra=filmMode?'《珞珈春日》三维画面。文字说明来自同一地标的实拍，拍摄角度和季节可能不同。':isVr?'拖动可环视四周，也可以开启自动环视。连续实拍可在 B 站原片中观看。':'';
 $('tip').textContent=extra;$('tip').hidden=!extra;syncURL()
}
function play(){
 if(playing){media();return}
 stop();
 const now=ticket, s=spot, v=creators[s.k];
 playing=true;
 $('zoom').hidden=$('label').hidden=$('panel').hidden=true;
 $('play').lastElementChild.textContent='回到定帧';
 if(!filmMode){
  const embed=new URL('https://player.bilibili.com/player.html');
  embed.search=new URLSearchParams({bvid:v.bv,p:v.part,t:Math.floor(s.t),autoplay:'1',muted:'1',danmaku:'0',refer:'0'}).toString();
  const frame=document.createElement('iframe');
  frame.allow='autoplay; fullscreen; picture-in-picture';
  frame.allowFullscreen=true;frame.setAttribute('scrolling','no');
  frame.referrerPolicy='strict-origin-when-cross-origin';
  frame.title=v.title+' '+stamp(s.t);
  frame.onload=()=>{if(now===ticket)say('')};
  frame.onerror=()=>{if(now===ticket)say('播放器暂时无法打开，请点击下方的“B 站原片”。')};
  frame.src=embed.href;official.hidden=false;official.replaceChildren(frame);
  say('正在打开 B 站原片…');
  setTimeout(()=>{if(now===ticket)say('')},9000);
  $('tip').hidden=false;
  $('tip').textContent='当前片段从 '+stamp(s.t)+' 开始。如果没有跳转到相应时间，请点“B 站原片”在原站查看。';
  return
 }
 const start=s.film,cut=window.CUT||{},save=!!navigator.connection?.saveData;
 const sources=[cut.source||'./spring.mp4',cut.low||'./spring-lite.mp4'];
 if(save)sources.reverse();
 player.controls=true;player.hidden=false;player.muted=true;player.playsInline=true;
 player.onplaying=()=>{if(now===ticket)say('')};
 player.onwaiting=()=>{if(now===ticket)say('正在加载影片…')};
 player.onended=()=>{if(now===ticket)media()};
 let serial=0;
 function tryPlay(){
  if(now!==ticket)return;
  if(!sources.length){media();flash('暂时无法播放，请检查网络后重试。');return}
  const attempt=++serial;
  const fail=()=>{if(now===ticket&&attempt===serial)tryPlay()};
  player.onerror=fail;
  player.onloadedmetadata=()=>{if(now===ticket&&Math.abs(player.currentTime-start)>.3)player.currentTime=start};
  const url=new URL(sources.shift(),new URL('../',document.baseURI));url.hash='t='+start;
  player.src=url.href;say('正在加载影片…');
  player.play().catch(e=>{
   if(now!==ticket||attempt!==serial)return;
   if(e.name==='NotAllowedError'){say('');flash('点击画面即可继续播放。');return}
   if(e.name!=='AbortError')fail()
  })
 }
 tryPlay()
}
$('play').onclick=play;
$('compare').onclick=()=>{filmMode=!filmMode;media()};
const watcher='IntersectionObserver' in window?new IntersectionObserver(entries=>{
 for(const e of entries)if(e.isIntersecting){e.target.src=e.target.dataset.photo;watcher.unobserve(e.target)}
},{root:list,rootMargin:'200px'}):null;


function choose(s,shift=true){
 spot=s;filmMode=false;media();
 const v=creators[s.k],i=visible.indexOf(s);
 $('name').textContent=s.title;$('note').textContent=s.note;
 $('loc').textContent=zones[s.g][0]+'   /   '+v.kind+' '+stamp(s.t);
 $('credit').textContent=v.author+'  ·  '+v.date+' 发布';
 $('jump').href=s.url;$('jump').title=v.title;
 $('index').textContent=num(i+1)+'/'+num(visible.length);
 $('pre').disabled=$('next').disabled=visible.length<2;
 for(const b of list.children){
  const active=Number(b.dataset.id)===s.id;b.setAttribute('aria-current',String(active));
  if(active&&shift){
   const br=b.getBoundingClientRect(),lr=list.getBoundingClientRect();
   if(br.top<lr.top||br.bottom>lr.bottom)list.scrollTop+=br.top-lr.top-(lr.height-br.height)/2;
   if(br.left<lr.left||br.right>lr.right)list.scrollLeft+=br.left-lr.left-(lr.width-br.width)/2;
  }
 }
 for(const g of modal.querySelectorAll('[data-location]'))g.classList.toggle('active',Number(g.dataset.location)===s.g);

}
function browse(id=0){
 focusVR=vr.getAttribute('aria-pressed')==='true';
 visible=items.filter(s=>focusVR?s.rot:picker.value==='all'||+picker.value===s.g);
 watcher?.disconnect();list.replaceChildren();
 $('total').textContent=visible.length+' 个取景点';
 for(const s of visible){
  const b=document.createElement('button'), thumb=new Image(), t=document.createElement('span'),info=document.createElement('small');
  const v=creators[s.k];b.type='button';b.className='entry';b.dataset.id=s.id;
  thumb.alt='';thumb.decoding='async';thumb.dataset.photo='./thumbs/'+s.img+'.webp';
  if(watcher)watcher.observe(thumb);else{thumb.loading='lazy';thumb.src=thumb.dataset.photo}
  info.textContent=(s.rot?'360°':v.date.slice(0,4))+' · '+v.kind+' '+stamp(s.t);
  t.append(info,document.createTextNode(s.title));b.append(thumb,t);
  b.onclick=()=>{choose(s);if($('stage').getBoundingClientRect().top<0)$('stage').scrollIntoView({block:'start'})};list.append(b)
 }
 list.scrollTop=list.scrollLeft=0;
 choose(visible.find(s=>s.id===id)||visible[0])
}
zones.forEach((z,i)=>picker.add(new Option(z[0],i)));
picker.onchange=()=>{vr.setAttribute('aria-pressed','false');browse()};
vr.onclick=()=>{
 vr.setAttribute('aria-pressed',String(!focusVR));picker.value='all';
 browse(focusVR?spot.id:items.find(s=>s.k==='vr'&&s.t===72).id)
};
function step(m){choose(visible[(visible.indexOf(spot)+m+visible.length)%visible.length])}
$('pre').onclick=()=>step(-1);$('next').onclick=()=>step(1);
document.addEventListener('keydown',e=>{
 if(modal.open||$('manualLink').open||$('zoomed').open||e.target.closest('input,select,video,canvas')||e.altKey||e.metaKey||e.ctrlKey)return;
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();step(e.key==='ArrowRight'?1:-1)}
});
function mapMode(detail){
 $('near').hidden=!detail;$('whole').hidden=detail;
 $('detail').setAttribute('aria-pressed',String(detail));$('overview').setAttribute('aria-pressed',String(!detail))
}
$('mapOpen').onclick=()=>{if(playing)media();mapMode(spot.g===1);modal.showModal()};
$('detail').onclick=()=>mapMode(true);$('overview').onclick=()=>mapMode(false);
$('close').onclick=()=>modal.close();
$('tryride').onclick=()=>{modal.close();picker.value='1';picker.onchange();$('play').focus({preventScroll:true})};
for(const v of Object.values(creators)){
 const a=document.createElement('a'),auth=document.createElement('b'),t=document.createElement('span'),line=document.createElement('small');
 a.href=v.link+'t=0';a.target='_blank';a.rel='noopener noreferrer';
 auth.textContent=v.kind+' ↗';t.textContent=v.title;
 line.textContent=v.author+' · '+v.date+' · '+stamp(Math.round(v.length));
 t.append(line);a.append(auth,t);$('films').append(a)
}
function restore(){
 const init=location.hash.match(/^#(vr|all|[0-8])-(\d+)(-film)?$/);
 picker.value=(init&&init[1]!=='vr')?init[1]:'all';
 vr.setAttribute('aria-pressed',String(!!init&&init[1]==='vr'));
 browse(init?+init[2]:1);
 if(init&&init[3]&&spot.film){filmMode=true;media()}
}
restore();
window.addEventListener('hashchange',restore);
window.addEventListener('pagehide',()=>{if(playing)media();else halt()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(spinning){halt();project()}if(!player.hidden)player.pause()}});
$('share').onclick=async()=>{
 const url=location.href,title=spot.title+' · 飞越武大';
 if(navigator.share){
  try{await navigator.share({title,url});return}catch(error){if(error.name==='AbortError')return}
 }
 try{await navigator.clipboard.writeText(url);flash('已复制当前取景点的链接。')}
 catch(error){$('address').value=url;$('manualLink').showModal();$('address').select()}
};
$('linkClose').onclick=()=>$('manualLink').close();
const closeup=$('zoomed'),box=$('zoomview'),big=$('large');
let factor=1,zdrag=null;
function sizePicture(n,x,y){
 const posX=x??((box.scrollLeft+box.clientWidth/2)/Math.max(1,big.clientWidth));
 const posY=y??((box.scrollTop+box.clientHeight/2)/Math.max(1,big.clientHeight));
 factor=clamp(n,1,8);
 big.style.width=Math.round(box.clientWidth*factor)+'px';
 $('minus').disabled=factor===1;
 $('plus').disabled=factor===8;
 $('amount').textContent=factor+'×';
 box.scrollLeft=big.clientWidth*posX-box.clientWidth/2;
 box.scrollTop=big.clientHeight*posY-box.clientHeight/2
}
$('zoom').onclick=()=>{
 const sign=spot.k==='ride'&&spot.t===834.3&&!filmMode;
 $('zoomtitle').textContent=filmMode?'成片  /  '+stamp(spot.film):spot.title;
 big.alt=still.alt;
 big.onload=()=>sizePicture(sign?(box.clientWidth<520?5:4):(box.clientWidth<520?3:2),sign ? .466 : .5,sign ? .09 : .5);
 closeup.showModal();big.src=still.src;
};
$('exitZoom').onclick=()=>closeup.close();
closeup.onclose=()=>{zdrag=null;big.onload=null;big.removeAttribute('src')};
$('plus').onclick=()=>sizePicture(factor+1);
$('minus').onclick=()=>sizePicture(factor-1);
box.onpointerdown=e=>{
 if(e.button!==0||e.pointerType==='touch')return;
 box.setPointerCapture(e.pointerId);
 zdrag={x:e.clientX+box.scrollLeft,y:e.clientY+box.scrollTop}
};
box.onpointermove=e=>{if(zdrag){box.scrollLeft=zdrag.x-e.clientX;box.scrollTop=zdrag.y-e.clientY}};
box.onlostpointercapture=()=>{zdrag=null};
window.addEventListener('resize',()=>{if(closeup.open)sizePicture(factor)});
