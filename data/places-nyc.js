// 纽约 2026-12-23 新增。坐标双源核对（OSM+美国人口普查局）。
window.PLACES=(window.PLACES||[]).concat(
[
 {
  "id": "nyc-intake-men",
  "city": "nyc",
  "cat": [
   "shelter"
  ],
  "name": "单身男性庇护接入中心（8 E 3rd St）",
  "en": "Single Adult Intake Center – Men",
  "lat": 40.72587,
  "lng": -73.99115,
  "addr": "8 E 3rd St, New York, NY 10003",
  "phone": "311",
  "hoursText": "24小时全年开放",
  "hours": [
   [
    [
     0,
     1,
     2,
     3,
     4,
     5,
     6
    ],
    "00:00",
    "23:59"
   ]
  ],
  "who": "18岁以上单身男性",
  "note": "2026年8月起从30th Street搬到这里，旧地址不要去；不论移民身份，ID有帮助但非必需",
  "source": "https://www.nyc.gov/site/dhs/shelter/singleadults/single-adults-applying.page",
  "verified": "2026-12-23"
 },
 {
  "id": "nyc-franklin-women",
  "city": "nyc",
  "cat": [
   "shelter"
  ],
  "name": "Franklin 女性庇护接入（Bronx）",
  "en": "Franklin Shelter – Women",
  "lat": 40.82818,
  "lng": -73.90574,
  "addr": "1122 Franklin Ave, Bronx, NY 10456",
  "phone": "(929) 281-2330",
  "hoursText": "24小时全年开放",
  "hours": [
   [
    [
     0,
     1,
     2,
     3,
     4,
     5,
     6
    ],
    "00:00",
    "23:59"
   ]
  ],
  "who": "18岁以上单身女性",
  "note": "两个女性接入点之一，直接到场申请；不论移民身份",
  "source": "https://www.nyc.gov/site/dhs/shelter/singleadults/single-adults-applying.page",
  "verified": "2026-12-23"
 },
 {
  "id": "nyc-help-women",
  "city": "nyc",
  "cat": [
   "shelter"
  ],
  "name": "HELP 女性中心接入（Brooklyn）",
  "en": "HELP Women's Center",
  "lat": 40.67294,
  "lng": -73.90202,
  "addr": "114 Snediker Ave, Brooklyn, NY 11207",
  "phone": "(718) 483-7700",
  "hoursText": "24小时全年开放",
  "hours": [
   [
    [
     0,
     1,
     2,
     3,
     4,
     5,
     6
    ],
    "00:00",
    "23:59"
   ]
  ],
  "who": "18岁以上单身女性",
  "note": "全无障碍设施，行动不便者优先来这里；旧地址116 Williams Ave已不用",
  "source": "https://www.nyc.gov/site/dhs/shelter/singleadults/single-adults-applying.page",
  "verified": "2026-12-23"
 },
 {
  "id": "nyc-afic",
  "city": "nyc",
  "cat": [
   "shelter"
  ],
  "name": "成人家庭接入中心 AFIC",
  "en": "Adult Family Intake Center (AFIC)",
  "lat": 40.72582,
  "lng": -73.99155,
  "addr": "333 Bowery, New York, NY 10003",
  "phone": "311",
  "hoursText": "24小时全年开放",
  "hours": [
   [
    [
     0,
     1,
     2,
     3,
     4,
     5,
     6
    ],
    "00:00",
    "23:59"
   ]
  ],
  "who": "成人家庭（无21岁以下孩子，如夫妻）",
  "note": "2026年8月起从30th Street搬来；直接到场申请",
  "source": "https://access.nyc.gov/programs/homeless-intake-shelters-and-drop-in-centers-dics/",
  "verified": "2026-12-23"
 },
 {
  "id": "nyc-path",
  "city": "nyc",
  "cat": [
   "shelter"
  ],
  "name": "PATH 家庭庇护接入（Bronx）",
  "en": "PATH – Family Intake",
  "lat": 40.82154,
  "lng": -73.9275,
  "addr": "151 E 151st St, Bronx, NY 10451",
  "phone": "(718) 503-6400",
  "hoursText": "24小时全年开放",
  "hours": [
   [
    [
     0,
     1,
     2,
     3,
     4,
     5,
     6
    ],
    "00:00",
    "23:59"
   ]
  ],
  "who": "带21岁以下孩子的家庭及孕妇",
  "note": "全市唯一家庭庇护入口，全体成年成员须到场；建议带ID和孩子证件，没有也可先去",
  "source": "https://www.nyc.gov/site/dhs/shelter/families/families-with-children-applying.page",
  "verified": "2026-12-23"
 },
 {
  "id": "nyc-borden-veterans",
  "city": "nyc",
  "cat": [
   "shelter"
  ],
  "name": "Borden Ave 退伍军人庇护所",
  "en": "Borden Avenue Veterans Residence",
  "lat": 40.73985,
  "lng": -73.94951,
  "addr": "21-10 Borden Ave, Long Island City, NY 11101",
  "phone": "(718) 784-5690",
  "hoursText": "24小时（住宿机构）",
  "hours": [],
  "who": "退伍军人",
  "note": "转介制不能直接去住：先经单身成人接入评估要求转介，或打1-877-424-3838",
  "source": "https://www.nyc.gov/site/dhs/shelter/singleadults/single-adults-applying.page",
  "verified": "2026-12-23"
 },
 {
  "id": "nyc-olivieri",
  "city": "nyc",
  "cat": [
   "daily",
   "meal",
   "shelter"
  ],
  "name": "Olivieri 24小时日间中心",
  "en": "Antonio Olivieri Drop-In Center",
  "lat": 40.74951,
  "lng": -73.99443,
  "addr": "257 W 30th St, New York, NY 10001",
  "phone": "(212) 947-3211",
  "hoursText": "24小时全年开放",
  "hours": [
   [
    [
     0,
     1,
     2,
     3,
     4,
     5,
     6
    ],
    "00:00",
    "23:59"
   ]
  ],
  "who": "无家可归成人",
  "note": "餐食、淋浴、洗衣、衣物、个案、庇护转介；近Penn Station，多为椅子过夜",
  "source": "https://urbanpathways.org/get-help/",
  "verified": "2026-12-23"
 },
 {
  "id": "nyc-pauls-place",
  "city": "nyc",
  "cat": [
   "daily",
   "meal",
   "shelter"
  ],
  "name": "Paul's Place 24小时日间中心",
  "en": "Paul's Place Drop-In Center",
  "lat": 40.73759,
  "lng": -73.9976,
  "addr": "114 W 14th St, New York, NY 10011",
  "phone": "(332) 895-6860",
  "hoursText": "24小时全年开放",
  "hours": [
   [
    [
     0,
     1,
     2,
     3,
     4,
     5,
     6
    ],
    "00:00",
    "23:59"
   ]
  ],
  "who": "无家可归成人",
  "note": "三餐、淋浴、洗衣、储物柜、休息椅；楼上Safe Haven床位须外展队转介",
  "source": "https://www.nyc.gov/assets/dhs/downloads/pdf/intake_drop_in_centers.pdf",
  "verified": "2026-12-23"
 },
 {
  "id": "nyc-9th-ave",
  "city": "nyc",
  "cat": [
   "daily",
   "meal",
   "shelter"
  ],
  "name": "9th Avenue 24小时日间中心",
  "en": "9th Avenue Drop-In Center",
  "lat": 40.76465,
  "lng": -73.9885,
  "addr": "771 9th Ave, New York, NY 10019",
  "phone": "(646) 974-6262",
  "hoursText": "24小时全年开放",
  "hours": [
   [
    [
     0,
     1,
     2,
     3,
     4,
     5,
     6
    ],
    "00:00",
    "23:59"
   ]
  ],
  "who": "无家可归成人",
  "note": "热餐、淋浴、洗衣、储物柜、充电；无床位但可过夜休息",
  "source": "https://urbanpathways.org/locations/9th-ave-drop-in-center/",
  "verified": "2026-12-23"
 },
 {
  "id": "nyc-gathering-place",
  "city": "nyc",
  "cat": [
   "daily",
   "meal",
   "shelter"
  ],
  "name": "The Gathering Place 日间中心（Brooklyn）",
  "en": "The Gathering Place Drop-In Center (CAMBA)",
  "lat": 40.67575,
  "lng": -73.90533,
  "addr": "2402 Atlantic Ave, Brooklyn, NY 11233",
  "phone": "(718) 385-8726",
  "hoursText": "24小时全年开放",
  "hours": [
   [
    [
     0,
     1,
     2,
     3,
     4,
     5,
     6
    ],
    "00:00",
    "23:59"
   ]
  ],
  "who": "无家可归成人",
  "note": "每日三餐、淋浴洗衣、邮件电话、住房转介",
  "source": "https://www.nyc.gov/assets/dhs/downloads/pdf/intake_drop_in_centers.pdf",
  "verified": "2026-12-23"
 },
 {
  "id": "nyc-qdic",
  "city": "nyc",
  "cat": [
   "daily",
   "meal",
   "shelter"
  ],
  "name": "Queens 日间中心 QDIC（Jamaica）",
  "en": "QDIC – Queens Drop-In Center",
  "lat": 40.69503,
  "lng": -73.8237,
  "addr": "100-32 Atlantic Ave, Jamaica, NY 11416",
  "phone": "(929) 218-7359",
  "hoursText": "24小时全年开放",
  "hours": [
   [
    [
     0,
     1,
     2,
     3,
     4,
     5,
     6
    ],
    "00:00",
    "23:59"
   ]
  ],
  "who": "无家可归成人",
  "note": "可整夜停留、有餐食洗衣；无床位无淋浴",
  "source": "https://www.nyc.gov/assets/dhs/downloads/pdf/intake_drop_in_centers.pdf",
  "verified": "2026-12-23"
 },
 {
  "id": "nyc-union-hall",
  "city": "nyc",
  "cat": [
   "daily",
   "shelter"
  ],
  "name": "Union Hall 日间中心（Jamaica）",
  "en": "Union Hall Drop-In Center",
  "lat": 40.70324,
  "lng": -73.79739,
  "addr": "92-32 Union Hall St, Jamaica, NY 11433",
  "phone": "311",
  "hoursText": "24小时全年开放",
  "hours": [
   [
    [
     0,
     1,
     2,
     3,
     4,
     5,
     6
    ],
    "00:00",
    "23:59"
   ]
  ],
  "who": "无家可归成人",
  "note": "直接进，无需接入评估；出发前打311确认",
  "source": "https://www.nyc.gov/assets/dhs/downloads/pdf/intake_drop_in_centers.pdf",
  "verified": "2026-12-23"
 },
 {
  "id": "nyc-living-room",
  "city": "nyc",
  "cat": [
   "daily",
   "meal",
   "shelter"
  ],
  "name": "The Living Room 日间中心（Bronx）",
  "en": "The Living Room Drop-In Center (BronxWorks)",
  "lat": 40.81682,
  "lng": -73.88982,
  "addr": "800 Barretto St, Bronx, NY 10474",
  "phone": "(718) 893-3606",
  "hoursText": "24小时全年开放",
  "hours": [
   [
    [
     0,
     1,
     2,
     3,
     4,
     5,
     6
    ],
    "00:00",
    "23:59"
   ]
  ],
  "who": "无家可归成人",
  "note": "餐食、淋浴、洗衣、个案；Safe Haven床位只接受外展队转介",
  "source": "https://bronxworks.org/our-services/adult-and-family-homeless-services/homeless-outreach-team/",
  "verified": "2026-12-23"
 },
 {
  "id": "nyc-project-hospitality-dropin",
  "city": "nyc",
  "cat": [
   "daily",
   "meal",
   "shelter"
  ],
  "name": "Project Hospitality 日间中心（Staten Island）",
  "en": "Project Hospitality Drop-In Center",
  "lat": 40.64557,
  "lng": -74.07825,
  "addr": "150 Richmond Terrace, Staten Island, NY 10301",
  "phone": "(718) 720-0079",
  "hoursText": "24小时全年开放",
  "hours": [
   [
    [
     0,
     1,
     2,
     3,
     4,
     5,
     6
    ],
    "00:00",
    "23:59"
   ]
  ],
  "who": "无家可归成人",
  "note": "三餐、淋浴洗衣、转介过夜庇护；近St. George渡轮站，旧地址25 Central Ave已不用",
  "source": "https://www.nyc.gov/assets/dhs/downloads/pdf/intake_drop_in_centers.pdf",
  "verified": "2026-12-23"
 },
 {
  "id": "nyc-covenant-house",
  "city": "nyc",
  "cat": [
   "shelter",
   "daily",
   "meal"
  ],
  "name": "圣约之家纽约（青年）",
  "en": "Covenant House New York",
  "lat": 40.7585,
  "lng": -73.99564,
  "addr": "460 W 41st St, New York, NY 10036",
  "phone": "(212) 613-0300",
  "hoursText": "24小时全年开放，可直接去",
  "hours": [
   [
    [
     0,
     1,
     2,
     3,
     4,
     5,
     6
    ],
    "00:00",
    "23:59"
   ]
  ],
  "who": "16–24岁无家可归青年，含年轻家庭、孕期青年",
  "note": "免费、开放接待不拒人；24/7热线1-800-621-4673",
  "source": "https://ny.covenanthouse.org/get-help/",
  "verified": "2026-12-23"
 },
 {
  "id": "nyc-ali-forney",
  "city": "nyc",
  "cat": [
   "daily",
   "meal",
   "help"
  ],
  "name": "Ali Forney 青年日间中心",
  "en": "Ali Forney Center – Drop-In Center",
  "lat": 40.75502,
  "lng": -73.99206,
  "addr": "307 W 38th St, New York, NY 10018",
  "phone": "(212) 206-0574",
  "hoursText": "新接待周一至周五8:00–20:00，周末10:00–18:00",
  "hours": [
   [
    [
     1,
     2,
     3,
     4,
     5
    ],
    "08:00",
    "20:00"
   ]
  ],
  "who": "16–24岁LGBTQ+无家可归青年",
  "note": "三餐、衣物、淋浴洗衣、医疗心理、紧急住房经接待安排；周三14:00–16:00关",
  "source": "https://www.aliforneycenter.org/get-help",
  "verified": "2026-12-23"
 },
 {
  "id": "nyc-the-door",
  "city": "nyc",
  "cat": [
   "daily",
   "meal",
   "help"
  ],
  "name": "The Door 青年中心（曼哈顿）",
  "en": "The Door – Manhattan Youth Center",
  "lat": 40.72413,
  "lng": -74.00514,
  "addr": "555 Broome St, New York, NY 10013",
  "phone": "(212) 941-9090",
  "hoursText": "周一至周六10:00–18:00",
  "hours": [
   [
    [
     1,
     2,
     3,
     4,
     5,
     6
    ],
    "10:00",
    "18:00"
   ]
  ],
  "who": "12–24岁青年，免费保密",
  "note": "淋浴、洗衣、餐食、医疗心理、法律、住房转介；无过夜床位",
  "source": "https://www.door.org/locations/",
  "verified": "2026-12-23"
 },
 {
  "id": "nyc-the-door-bronx",
  "city": "nyc",
  "cat": [
   "daily",
   "meal",
   "shelter"
  ],
  "name": "The Door 青年24小时站（Bronx）",
  "en": "The Door – Bronx 24-Hour Drop-In Center",
  "lat": 40.82125,
  "lng": -73.91232,
  "addr": "2999 Third Ave, Bronx, NY 10455",
  "phone": "(646) 230-1037",
  "hoursText": "24小时全年开放",
  "hours": [
   [
    [
     0,
     1,
     2,
     3,
     4,
     5,
     6
    ],
    "00:00",
    "23:59"
   ]
  ],
  "who": "16–24岁无家可归青年",
  "note": "淋浴、洗衣、餐食、个案服务",
  "source": "https://www.door.org/rhy/",
  "verified": "2026-12-23"
 },
 {
  "id": "nyc-streetwork-harlem",
  "city": "nyc",
  "cat": [
   "daily",
   "meal",
   "help"
  ],
  "name": "Streetwork 青年站（Harlem）",
  "en": "Safe Horizon Streetwork – Harlem Drop-In",
  "lat": 40.80928,
  "lng": -73.94868,
  "addr": "209 W 125th St, New York, NY 10027",
  "phone": "(212) 695-2220",
  "hoursText": "周一二四五六日12:00–17:00（周三关）",
  "hours": [
   [
    [
     1,
     2,
     4,
     5,
     6,
     0
    ],
    "12:00",
    "17:00"
   ]
  ],
  "who": "25岁以下街头青年",
  "note": "餐食、个案、住房转介；新客户接待10:15–12:00每日限4个请早到",
  "source": "https://www.safehorizon.org/streetwork/",
  "verified": "2026-12-23"
 },
 {
  "id": "nyc-harlem-va",
  "city": "nyc",
  "cat": [
   "help",
   "shelter"
  ],
  "name": "Harlem VA 退伍军人资源中心",
  "en": "Harlem VA Clinic – CRRC",
  "lat": 40.80741,
  "lng": -73.94421,
  "addr": "55 W 125th St, New York, NY 10027",
  "phone": "1-877-424-3838",
  "hoursText": "时间先电话确认",
  "hours": [],
  "who": "无家可归/有风险退伍军人",
  "note": "11楼1101室；食物庇护、住房、医疗、就业；全国热线24/7",
  "source": "https://www.va.gov/new-york-harbor-health-care/locations/harlem-va-clinic/",
  "verified": "2026-12-23"
 },
 {
  "id": "nyc-housing-works",
  "city": "nyc",
  "cat": [
   "daily",
   "help"
  ],
  "name": "Housing Works 日间站",
  "en": "Housing Works – Positive Health Project",
  "lat": 40.7543,
  "lng": -73.99234,
  "addr": "301 W 37th St, New York, NY 10018",
  "phone": "(212) 465-8304",
  "hoursText": "周一至周五9:00–20:00，周六10:00–18:00",
  "hours": [
   [
    [
     1,
     2,
     3,
     4,
     5
    ],
    "09:00",
    "20:00"
   ]
  ],
  "who": "HIV感染者、跨性别者、物质使用人群等",
  "note": "减害日间站含淋浴、检测、咨询，无需保险；住房经资格评估",
  "source": "https://www.housingworks.org/locations/positive-health-project",
  "verified": "2026-12-23"
 },
 {
  "id": "nyc-camba-homebase",
  "city": "nyc",
  "cat": [
   "help"
  ],
  "name": "CAMBA HomeBase 防无家可归（Bed-Stuy）",
  "en": "CAMBA HomeBase – Bedford-Stuyvesant",
  "lat": 40.67853,
  "lng": -73.92019,
  "addr": "1958 Fulton St, Brooklyn, NY 11233",
  "phone": "(718) 408-5756",
  "hoursText": "周一至周五9:00–16:00可直接去",
  "hours": [
   [
    [
     1,
     2,
     3,
     4,
     5
    ],
    "09:00",
    "16:00"
   ]
  ],
  "who": "住房危机家庭与个人（按ZIP分区）",
  "note": "防驱逐、租金援助、法律；庇护床位须经DHS申请不能直接住",
  "source": "https://www.nyc.gov/site/hra/help/homebase-locations.page",
  "verified": "2026-12-23"
 },
 {
  "id": "nyc-bowery-mission",
  "city": "nyc",
  "cat": [
   "meal",
   "shelter"
  ],
  "name": "Bowery 使命团每日三餐",
  "en": "The Bowery Mission",
  "lat": 40.72197,
  "lng": -73.9928,
  "addr": "227 Bowery, New York, NY 10002",
  "phone": "(212) 674-3456",
  "hoursText": "每日三餐：早8:00、午13:00、晚17:30开始",
  "hours": [
   [
    [
     0,
     1,
     2,
     3,
     4,
     5,
     6
    ],
    "08:00",
    "19:00"
   ]
  ],
  "who": "任何有需要者，无需ID",
  "note": "全年无休，堂食或外带；餐前30分钟有简短礼拜",
  "source": "https://www.bowery.org/get-help/",
  "verified": "2026-12-23"
 },
 {
  "id": "nyc-holy-apostles",
  "city": "nyc",
  "cat": [
   "meal",
   "food"
  ],
  "name": "Holy Apostles 免费餐",
  "en": "Holy Apostles Soup Kitchen",
  "lat": 40.74935,
  "lng": -73.99897,
  "addr": "296 9th Ave, New York, NY 10001",
  "phone": "(212) 924-0167",
  "hoursText": "热餐周一至周五10:30–12:30；食物银行周二至周四13:30–14:30",
  "hours": [
   [
    [
     1,
     2,
     3,
     4,
     5
    ],
    "10:30",
    "12:30"
   ]
  ],
  "who": "热餐所有人欢迎无审查",
  "note": "12月25日圣诞节热餐照常10:30–12:30；食物银行新访客须登记带ID+住址证明；出发前确认时间",
  "source": "https://holyapostlesnyc.org/organizer/holy-apostles-soup-kitchen/",
  "verified": "2026-12-23"
 },
 {
  "id": "nyc-xavier",
  "city": "nyc",
  "cat": [
   "meal",
   "food"
  ],
  "name": "Xavier Mission 周日餐",
  "en": "Xavier Mission – Welcome Table",
  "lat": 40.73786,
  "lng": -73.99558,
  "addr": "55 W 15th St, New York, NY 10011",
  "phone": "(212) 627-2100",
  "hoursText": "免费餐每周日13:00–15:00",
  "hours": [
   [
    [
     0
    ],
    "13:00",
    "15:00"
   ]
  ],
  "who": "任何人，无需登记",
  "note": "周日补位点；食物银行每月第2个周六须登记",
  "source": "https://xaviermission.org/program/welcometable/",
  "verified": "2026-12-23"
 },
 {
  "id": "nyc-foodbank-harlem",
  "city": "nyc",
  "cat": [
   "meal",
   "food"
  ],
  "name": "纽约食物银行社区厨房（Harlem）",
  "en": "Food Bank For NYC – Community Kitchen",
  "lat": 40.80393,
  "lng": -73.955,
  "addr": "252 W 116th St, New York, NY 10026",
  "phone": "(212) 566-7855",
  "hoursText": "社区餐周一三五16:00–18:00；60岁以上午餐周一至周五12:00起",
  "hours": [
   [
    [
     1,
     3,
     5
    ],
    "16:00",
    "18:00"
   ]
  ],
  "who": "全年龄，家庭欢迎",
  "note": "重大节假日关闭（含12月25日圣诞节）；请带带出生日期的ID；免费农贸发放每月第2、4个周二需预约",
  "source": "https://www.foodbanknyc.org/find-food/community-kitchen/",
  "verified": "2026-12-23"
 },
 {
  "id": "nyc-bread-life",
  "city": "nyc",
  "cat": [
   "meal",
   "food"
  ],
  "name": "St. John's Bread & Life（Brooklyn）",
  "en": "St. John's Bread & Life",
  "lat": 40.69039,
  "lng": -73.9289,
  "addr": "795 Lexington Ave, Brooklyn, NY 11221",
  "phone": "(718) 574-0058",
  "hoursText": "外带餐9:00–12:30；食物银行周一至周四8:00–14:00",
  "hours": [
   [
    [
     1,
     2,
     3,
     4
    ],
    "08:00",
    "14:00"
   ]
  ],
  "who": "外带餐所有人欢迎无需ID",
  "note": "食物银行新客登记带ID+住址证明（庇护所信件可）；出发前电话确认星期",
  "source": "https://www.breadandlife.org/how-to-get-help/",
  "verified": "2026-12-23"
 },
 {
  "id": "nyc-tcah",
  "city": "nyc",
  "cat": [
   "food"
  ],
  "name": "Campaign Against Hunger 超级食物银行",
  "en": "The Campaign Against Hunger – SuperPantry",
  "lat": 40.67836,
  "lng": -73.91813,
  "addr": "2004 Fulton St, Brooklyn, NY 11233",
  "phone": "(718) 773-3551",
  "hoursText": "周一至周五9:30–17:30",
  "hours": [
   [
    [
     1,
     2,
     3,
     4,
     5
    ],
    "09:30",
    "17:30"
   ]
  ],
  "who": "有需要的人，建议带ID",
  "note": "自选式免费食物超市，出发前电话确认",
  "source": "https://www.tcahnyc.org/locations/",
  "verified": "2026-12-23"
 },
 {
  "id": "nyc-masbia-boro-park",
  "city": "nyc",
  "cat": [
   "meal",
   "food"
  ],
  "name": "Masbia Boro Park 晚餐",
  "en": "Masbia of Boro Park",
  "lat": 40.63234,
  "lng": -73.99545,
  "addr": "5402 New Utrecht Ave, Brooklyn, NY 11219",
  "phone": "(718) 972-4446",
  "hoursText": "晚餐周一至周四，最后供餐18:30（犹太节日关）",
  "hours": [
   [
    [
     1,
     2,
     3,
     4
    ],
    "15:00",
    "18:30"
   ]
  ],
  "who": "所有人，无需证件",
  "note": "犹太洁食，堂食不可外带；食物包每周1次须预约",
  "source": "https://masbiaboropark.org/getfood",
  "verified": "2026-12-23"
 },
 {
  "id": "nyc-masbia-flatbush",
  "city": "nyc",
  "cat": [
   "meal",
   "food"
  ],
  "name": "Masbia Flatbush 晚餐",
  "en": "Masbia of Flatbush",
  "lat": 40.62411,
  "lng": -73.96516,
  "addr": "1372 Coney Island Ave, Brooklyn, NY 11230",
  "phone": "(718) 972-4446",
  "hoursText": "晚餐周一至周四，最后供餐18:30（犹太节日关）",
  "hours": [
   [
    [
     1,
     2,
     3,
     4
    ],
    "15:00",
    "18:30"
   ]
  ],
  "who": "所有人，无需证件",
  "note": "犹太洁食，堂食不可外带；食物包每周1次须预约",
  "source": "https://www.masbiaflatbush.org/eating_at_masbia",
  "verified": "2026-12-23"
 },
 {
  "id": "nyc-masbia-queens",
  "city": "nyc",
  "cat": [
   "meal",
   "food"
  ],
  "name": "Masbia Queens 热餐",
  "en": "Masbia of Queens",
  "lat": 40.73235,
  "lng": -73.84901,
  "addr": "105-47 64th Rd, Forest Hills, NY 11375",
  "phone": "(718) 972-4446",
  "hoursText": "热餐周一至周四15:00–19:00（犹太节日关）",
  "hours": [
   [
    [
     1,
     2,
     3,
     4
    ],
    "15:00",
    "19:00"
   ]
  ],
  "who": "所有人，无需ID",
  "note": "堂食无需预约；食物包须预约每7天1次",
  "source": "https://www.masbiaqueens.org/location_and_hours",
  "verified": "2026-12-23"
 },
 {
  "id": "nyc-astoria-pantry",
  "city": "nyc",
  "cat": [
   "food"
  ],
  "name": "Astoria 食物银行",
  "en": "Astoria Food Pantry",
  "lat": 40.78072,
  "lng": -73.89646,
  "addr": "25-82 Steinway St, Astoria, NY 11103",
  "phone": "",
  "hoursText": "周一8:00–10:30、周六13:00起（时间以机构页面为准）",
  "hours": [
   [
    [
     1
    ],
    "08:00",
    "10:30"
   ]
  ],
  "who": "任何人，无需ID无需证明",
  "note": "每位到场者限1袋",
  "source": "https://council.nyc.gov/tiffany-caban/resources/",
  "verified": "2026-12-23"
 },
 {
  "id": "nyc-hour-children",
  "city": "nyc",
  "cat": [
   "food"
  ],
  "name": "Hour Children 食物银行（LIC）",
  "en": "Hour Children Community Food Pantry",
  "lat": 40.75323,
  "lng": -73.94671,
  "addr": "36-49 11th St, Long Island City, NY 11106",
  "phone": "(718) 482-8226",
  "hoursText": "周一14:00–16:00、周二10:30–12:30、周四14:00–16:00",
  "hours": [
   [
    [
     1,
     4
    ],
    "14:00",
    "16:00"
   ]
  ],
  "who": "有需要的人",
  "note": "入口在11th St围栏停车场内绿色遮阳棚下；出发前电话确认",
  "source": "https://www.hourchildren.org/",
  "verified": "2026-12-23"
 },
 {
  "id": "nyc-pots",
  "city": "nyc",
  "cat": [
   "meal",
   "food",
   "help"
  ],
  "name": "POTS 社区食堂（Bronx）",
  "en": "Part of the Solution (POTS)",
  "lat": 40.8657,
  "lng": -73.88648,
  "addr": "2759 Webster Ave, Bronx, NY 10458",
  "phone": "(718) 220-4892",
  "hoursText": "午餐周一至周六12:30–15:00；食物银行周一至周六8:30–11:00",
  "hours": [
   [
    [
     1,
     2,
     3,
     4,
     5,
     6
    ],
    "12:30",
    "15:00"
   ]
  ],
  "who": "有需要的人",
  "note": "食物银行每户每月1次须先登记（分机101）",
  "source": "https://potsbronx.org/english/programs/",
  "verified": "2026-12-23"
 },
 {
  "id": "nyc-abraham-house",
  "city": "nyc",
  "cat": [
   "food"
  ],
  "name": "Abraham House 食物发放（Bronx）",
  "en": "Abraham House Food Program",
  "lat": 40.81115,
  "lng": -73.92094,
  "addr": "340 Willis Ave, Bronx, NY 10454",
  "phone": "(718) 292-9321",
  "hoursText": "每周六9:00–11:00",
  "hours": [
   [
    [
     6
    ],
    "09:00",
    "11:00"
   ]
  ],
  "who": "任何到门口的人",
  "note": "出发前电话确认时间",
  "source": "https://www.abrahamhouse.org/",
  "verified": "2026-12-23"
 },
 {
  "id": "nyc-cityharvest-melrose",
  "city": "nyc",
  "cat": [
   "food"
  ],
  "name": "City Harvest 移动市场 Melrose（Bronx）",
  "en": "City Harvest Mobile Market – Melrose",
  "lat": 40.82317,
  "lng": -73.92193,
  "addr": "286 E 156th St, Bronx, NY 10451",
  "phone": "(646) 412-0729",
  "hoursText": "每月第2个周六+第4个周三9:30–11:30",
  "hours": [],
  "who": "须为Bronx居民",
  "note": "带住址证明和袋子/推车；天气可能调整",
  "source": "https://www.cityharvest.org/mobile-markets/",
  "verified": "2026-12-23"
 },
 {
  "id": "nyc-project-hospitality-food",
  "city": "nyc",
  "cat": [
   "meal",
   "food"
  ],
  "name": "Project Hospitality 厨房（Staten Island）",
  "en": "Project Hospitality – Community Kitchen",
  "lat": 40.62514,
  "lng": -74.07992,
  "addr": "211 Canal St, Staten Island, NY 10304",
  "phone": "(718) 815-0800",
  "hoursText": "热餐周二四12:00–13:00；食物银行周二四9:00–11:00、周三9:00–12:00",
  "hours": [
   [
    [
     2,
     4
    ],
    "12:00",
    "13:00"
   ]
  ],
  "who": "任何人，不拒绝任何人",
  "note": "建议带ID+住址证明",
  "source": "https://www.projecthospitality.org/get-help",
  "verified": "2026-12-23"
 },
 {
  "id": "nyc-cityharvest-stapleton",
  "city": "nyc",
  "cat": [
   "food"
  ],
  "name": "City Harvest 移动市场 Stapleton",
  "en": "City Harvest Mobile Market – Stapleton",
  "lat": 40.62213,
  "lng": -74.08062,
  "addr": "75 Hill St, Staten Island, NY 10304",
  "phone": "(646) 412-0600",
  "hoursText": "每月第1个周二+第3个周六9:30–11:30",
  "hours": [],
  "who": "须为Staten Island居民",
  "note": "带住址证明和袋子/推车；天气可能调整",
  "source": "https://www.cityharvest.org/mobile-markets/",
  "verified": "2026-12-23"
 },
 {
  "id": "nyc-shower-power",
  "city": "nyc",
  "cat": [
   "daily"
  ],
  "name": "Shower Power 免费淋浴（Harlem）",
  "en": "Shower Power @ Harlem United",
  "lat": 40.8108,
  "lng": -73.95226,
  "addr": "321 W 125th St, New York, NY 10027",
  "phone": "",
  "hoursText": "周一三五9:30–15:00；周二女性专场9:30–13:30",
  "hours": [
   [
    [
     1,
     3,
     5
    ],
    "09:30",
    "15:00"
   ]
  ],
  "who": "任何需要洗澡的人，免费全年",
  "note": "热水淋浴、毛巾、新衣物、卫生用品；出发前查官网",
  "source": "https://www.showerpowernyc.org/program/",
  "verified": "2026-12-23"
 },
 {
  "id": "nyc-care-homeless",
  "city": "nyc",
  "cat": [
   "help"
  ],
  "name": "Care For the Homeless 诊所",
  "en": "Care For the Homeless – East Broadway",
  "lat": 40.71364,
  "lng": -73.99363,
  "addr": "91 E Broadway, New York, NY 10002",
  "phone": "(833) 423-4273",
  "hoursText": "先电话确认时段（24/7电话可约当日）",
  "hours": [],
  "who": "无家可归/住房不稳者",
  "note": "不论支付能力；初级/行为健康/牙科，先电话问",
  "source": "https://www.careforthehomeless.org/find-care/health-care-resources/",
  "verified": "2026-12-23"
 },
 {
  "id": "nyc-chn-les",
  "city": "nyc",
  "cat": [
   "help"
  ],
  "name": "CHN 下东城健康中心",
  "en": "Community Healthcare Network – Lower East Side",
  "lat": 40.72213,
  "lng": -73.98568,
  "addr": "255 E Houston St, New York, NY 10002",
  "phone": "(866) 246-8259",
  "hoursText": "周一至周五，先电话预约确认",
  "hours": [],
  "who": "低收入/无保险均可",
  "note": "滑动收费，英西语服务，有walk-in",
  "source": "https://www.chnnyc.org/center/chn-lower-east-side/",
  "verified": "2026-12-23"
 },
 {
  "id": "nyc-callen-lorde",
  "city": "nyc",
  "cat": [
   "help"
  ],
  "name": "Callen-Lorde 诊所（Chelsea）",
  "en": "Callen-Lorde Chelsea",
  "lat": 40.74304,
  "lng": -74.00312,
  "addr": "356 W 18th St, New York, NY 10011",
  "phone": "(212) 271-7200",
  "hoursText": "周一至周四8:15–20:15、周五9:45–16:45、周六9:00–15:15",
  "hours": [
   [
    [
     1,
     2,
     3,
     4
    ],
    "08:15",
    "20:15"
   ]
  ],
  "who": "LGBTQ+社区为主，不论支付能力",
  "note": "初级、性健康、行为健康、跨性别健康、HIV服务",
  "source": "https://callen-lorde.org/chelsea/",
  "verified": "2026-12-23"
 },
 {
  "id": "nyc-idnyc",
  "city": "nyc",
  "cat": [
   "help"
  ],
  "name": "IDNYC 办证中心（Union Square）",
  "en": "IDNYC Enrollment Center – Union Square",
  "lat": 40.73556,
  "lng": -73.988,
  "addr": "109 E 16th St, New York, NY 10003",
  "phone": "311",
  "hoursText": "周四walk-in先到先得；其余工作日预约",
  "hours": [],
  "who": "纽约居民10岁以上",
  "note": "无地址/安全顾虑者可在此自取卡；其他区walk-in日见官网",
  "source": "https://www.nyc.gov/site/idnyc/card/locations.page",
  "verified": "2026-12-23"
 },
 {
  "id": "nyc-nypl-snfl",
  "city": "nyc",
  "cat": [
   "daily"
  ],
  "name": "纽约公共图书馆 SNFL（避寒充电）",
  "en": "Stavros Niarchos Foundation Library",
  "lat": 40.752,
  "lng": -73.98188,
  "addr": "455 Fifth Ave, New York, NY 10016",
  "phone": "(212) 340-0863",
  "hoursText": "周一至周四8:00–21:00、周五8:00–20:00、周末10:00–18:00",
  "hours": [
   [
    [
     1,
     2,
     3,
     4
    ],
    "08:00",
    "21:00"
   ]
  ],
  "who": "公众免费",
  "note": "避寒、座位、Wi-Fi；电脑需借书证",
  "source": "https://www.nypl.org/locations/snfl",
  "verified": "2026-12-23"
 },
 {
  "id": "nyc-bpl-central",
  "city": "nyc",
  "cat": [
   "daily",
   "help"
  ],
  "name": "布鲁克林中央图书馆（避寒）",
  "en": "Brooklyn Public Library – Central",
  "lat": 40.67213,
  "lng": -73.96819,
  "addr": "10 Grand Army Plaza, Brooklyn, NY 11238",
  "phone": "(718) 230-2100",
  "hoursText": "周一至周四9:00–20:00、周五六9:00–18:00、周日13:00–17:00",
  "hours": [
   [
    [
     1,
     2,
     3,
     4
    ],
    "09:00",
    "20:00"
   ]
  ],
  "who": "公众免费",
  "note": "避寒、Wi-Fi、电脑；同址有IDNYC办证点",
  "source": "https://www.bklynlibrary.org/locations/central",
  "verified": "2026-12-23"
 },
 {
  "id": "nyc-qpl-central",
  "city": "nyc",
  "cat": [
   "daily",
   "help"
  ],
  "name": "皇后区中央图书馆（避寒）",
  "en": "Queens Public Library – Central",
  "lat": 40.70789,
  "lng": -73.79471,
  "addr": "89-11 Merrick Blvd, Jamaica, NY 11432",
  "phone": "(718) 990-0700",
  "hoursText": "周一至周四10:00–20:00、周五10:00–18:00、周六10:00–17:00、周日12:00–17:00",
  "hours": [
   [
    [
     1,
     2,
     3,
     4
    ],
    "10:00",
    "20:00"
   ]
  ],
  "who": "公众免费",
  "note": "避寒、Wi-Fi；同址IDNYC周五walk-in",
  "source": "https://queenslibrary.org/about-us/locations",
  "verified": "2026-12-23"
 },
 {
  "id": "nyc-sleep-penn",
  "city": "nyc",
  "cat": [
   "sleep"
  ],
  "name": "Penn Station 周边露宿区域",
  "en": "Penn Station area (approx.)",
  "lat": 40.7505,
  "lng": -73.9935,
  "radius": 600,
  "addr": "曼哈顿 Penn Station 一带（模糊区域）",
  "phone": "311",
  "hoursText": "夜间（模糊区域）",
  "hours": [],
  "who": "街头露宿者",
  "note": "极寒Code Blue时任何庇护所/drop-in免接入直接进；打311叫外展队，危险打911",
  "source": "https://www.nyc.gov/site/dhs/outreach/street-outreach.page",
  "verified": "2026-12-23"
 },
 {
  "id": "nyc-sleep-port-authority",
  "city": "nyc",
  "cat": [
   "sleep"
  ],
  "name": "Port Authority 周边露宿区域",
  "en": "Port Authority area (approx.)",
  "lat": 40.757,
  "lng": -73.9905,
  "radius": 600,
  "addr": "曼哈顿 Port Authority 巴士总站一带（模糊区域）",
  "phone": "311",
  "hoursText": "夜间（模糊区域）",
  "hours": [],
  "who": "街头露宿者",
  "note": "附近Olivieri、9th Ave日间中心24小时开放；极寒打311",
  "source": "https://www.nyc.gov/site/dhs/outreach/street-outreach.page",
  "verified": "2026-12-23"
 },
 {
  "id": "nyc-sleep-grand-central",
  "city": "nyc",
  "cat": [
   "sleep"
  ],
  "name": "Grand Central 周边露宿区域",
  "en": "Grand Central area (approx.)",
  "lat": 40.7527,
  "lng": -73.9772,
  "radius": 600,
  "addr": "曼哈顿 Grand Central 一带（模糊区域）",
  "phone": "311",
  "hoursText": "夜间（模糊区域）",
  "hours": [],
  "who": "街头露宿者",
  "note": "不要在地铁轨道/隧道停留非常危险；极寒Code Blue打311或去drop-in中心",
  "source": "https://www.nyc.gov/site/dhs/outreach/street-outreach.page",
  "verified": "2026-12-23"
 }
]
);
