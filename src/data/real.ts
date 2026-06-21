export type HtmlContact = {
  id: string;
  ev: string;
  co: string;
  role: string;
  title: string;
  name: string;
  phone: string;
  pri: number;
  vehicle?: string;
};

export type VehicleRoute = {
  date: string;
  group: string;
  time: string;
  seg: string;
  from: string;
  to: string;
  veh: string;
};

export type TodoItem = {
  id: number;
  title: string;
  day: string;
  time: string;
  owner: string;
  pri: "긴급" | "중요" | "일반";
  group: string;
  done: boolean;
  note: string;
};

export const HTML_CONTACTS: HtmlContact[] = [
  {id:"C001",ev:"미디어/딜러",co:"이든엔엘리스",role:"대행사_행사총괄",title:"실장",name:"곽승호",phone:"010-9281-9068",pri:1,vehicle:"295고7144"},
  {id:"C002",ev:"미디어/딜러",co:"기아",role:"기아_행사총괄",title:"책임",name:"황제",phone:"010-9882-7009",pri:1,vehicle:"19노6392"},
  {id:"C003",ev:"미디어/딜러",co:"기아",role:"기아_행사관리",title:"팀장",name:"김기순",phone:"010-9043-6173",pri:2,vehicle:"78아8255"},
  {id:"C019",ev:"미디어/딜러",co:"기아",role:"통역_미디어관리",title:"책임",name:"채동",phone:"010-3309-4895",pri:2,vehicle:"18어4858"},
  {id:"C004",ev:"미디어/딜러",co:"기아",role:"통역_미디어관리",title:"매니저",name:"도쿠나가 에미",phone:"010-5718-9839",pri:2,vehicle:""},
  {id:"C005",ev:"미디어/딜러",co:"기아",role:"통역_딜러관리",title:"지점장",name:"사와다",phone:"81-70-8346-4418",pri:2,vehicle:"78아8255"},
  {id:"C006",ev:"미디어/딜러",co:"기아",role:"현장_행사운영",title:"책임",name:"최석훈",phone:"010-9445-0094",pri:2,vehicle:"임8413"},
  {id:"C007",ev:"미디어/딜러",co:"연구소",role:"시승차량_담당",title:"책임",name:"김철승",phone:"010-8625-5199",pri:3,vehicle:""},
  {id:"C008",ev:"미디어/딜러",co:"화성용도차",role:"시승차량_담당",title:"책임",name:"김민수",phone:"010-7497-1569",pri:3,vehicle:""},
  {id:"C009",ev:"미디어/딜러",co:"캠버",role:"시승차량_담당",title:"이사",name:"조영진",phone:"010-4189-5097",pri:3,vehicle:""},
  {id:"C013",ev:"다이렉트카즈",co:"하모니렌터카",role:"이동_버스담당",title:"대표",name:"강태석",phone:"010-3199-3948",pri:3,vehicle:""},
  {id:"C015",ev:"다이렉트카즈",co:"기아",role:"이동_버스담당",title:"기사",name:"버스기사",phone:"010-8181-9852",pri:3,vehicle:""},
  {id:"C016",ev:"다이렉트카즈",co:"기아",role:"공장견학_담당",title:"책임",name:"오승영",phone:"010-3227-1426",pri:3,vehicle:""},
  {id:"C017",ev:"다이렉트카즈",co:"양평해장국",role:"식사_담당",title:"대표",name:"해장국",phone:"031-351-8111",pri:3,vehicle:""},
  {id:"C018",ev:"다이렉트카즈",co:"기아",role:"시승차량_담당",title:"책임",name:"윤상영",phone:"010-5628-3529",pri:3,vehicle:""},
];

export const VEHICLE_ROUTES: VehicleRoute[] = [
  // 6/22 다이렉트카즈 사원여행 1일차
  {date:"6/22(월)",group:"다이렉트카즈",time:"12:00",        seg:"픽업버스 미팅",            from:"김포국제공항",              to:"김포국제공항",              veh:"픽업버스"},
  {date:"6/22(월)",group:"다이렉트카즈",time:"12:30~13:00",  seg:"김포 → 동대문 호텔",        from:"김포국제공항",              to:"동대문 호텔(트레블로지)",       veh:"픽업버스"},
  // 6/23 다이렉트카즈 사원여행 2일차
  {date:"6/23(화)",group:"다이렉트카즈",time:"08:00",        seg:"기아버스 미팅",            from:"기아 본사",                to:"기아 본사",                veh:"기아버스"},
  {date:"6/23(화)",group:"다이렉트카즈",time:"08:00~08:40",  seg:"기아본사 → 동대문 호텔",    from:"기아 본사",                to:"동대문 호텔(트레블로지)",       veh:"기아버스"},
  {date:"6/23(화)",group:"다이렉트카즈",time:"09:00~10:30",  seg:"동대문 호텔 → PXC",        from:"동대문 호텔(트레블로지)",     to:"PXC",                     veh:"기아버스"},
  {date:"6/23(화)",group:"다이렉트카즈",time:"10:30~11:00",  seg:"PXC 견학",               from:"PXC",                     to:"PXC",                     veh:"기아버스"},
  {date:"6/23(화)",group:"다이렉트카즈",time:"11:00~11:40",  seg:"PXC → 양평해장국",         from:"PXC",                     to:"양평해장국 화성우정점",        veh:"기아버스"},
  {date:"6/23(화)",group:"다이렉트카즈",time:"11:40~12:20",  seg:"점심 식사",               from:"양평해장국 화성우정점",       to:"양평해장국 화성우정점",        veh:"기아버스"},
  {date:"6/23(화)",group:"다이렉트카즈",time:"12:20~12:30",  seg:"양평해장국 → EVO EAST",    from:"양평해장국 화성우정점",       to:"화성오토랜드 EVO EAST",       veh:"기아버스"},
  {date:"6/23(화)",group:"다이렉트카즈",time:"12:30~13:30",  seg:"EVO EAST 견학",           from:"화성오토랜드 EVO EAST",      to:"화성오토랜드 EVO EAST",       veh:"기아버스"},
  {date:"6/23(화)",group:"다이렉트카즈",time:"13:30~15:10",  seg:"EVO EAST → 동대문 호텔",   from:"화성오토랜드 EVO EAST",      to:"동대문 호텔(트레블로지)",       veh:"기아버스"},
  {date:"6/23(화)",group:"다이렉트카즈",time:"15:30~16:00",  seg:"동대문 호텔 → 기아본사",    from:"동대문 호텔(트레블로지)",     to:"기아 본사",                veh:"기아버스"},
  {date:"6/24(수)",group:"미디어",time:"12:00~13:00",seg:"김포 → 용인",from:"김포국제공항",to:"능이향 용인양지본점",veh:"76자3787"},
  {date:"6/24(수)",group:"미디어",time:"14:00~14:30",seg:"점심 → 비전스퀘어",from:"능이향 용인양지본점",to:"비전스퀘어",veh:"76자3787"},
  {date:"6/24(수)",group:"미디어",time:"15:10~16:30",seg:"비전스퀘어 → 본사",from:"비전스퀘어",to:"양재 본사",veh:"76자3787"},
  {date:"6/24(수)",group:"미디어",time:"17:50~19:00",seg:"본사 → 여의도",from:"양재 본사",to:"한강 유람선/여의도",veh:"76자3787"},
  {date:"6/24(수)",group:"미디어",time:"20:30~21:20",seg:"여의도 → 호텔",from:"한강 유람선/여의도",to:"신라스테이 서초",veh:"76자3787"},
  {date:"6/25(목)",group:"미디어",time:"07:00~08:30",seg:"호텔 → 화성",from:"신라스테이 서초",to:"Autoland 화성",veh:"76자3787"},
  {date:"6/25(목)",group:"미디어",time:"09:30~10:00",seg:"화성 → PXC",from:"Autoland 화성",to:"PXC",veh:"76자3787"},
  {date:"6/25(목)",group:"미디어",time:"11:30~12:00",seg:"PXC → 롤링힐스",from:"PXC",to:"롤링힐스",veh:"76자3787"},
  {date:"6/25(목)",group:"미디어",time:"15:45~18:00",seg:"화성 → 서울",from:"남양연구소",to:"백마김씨네",veh:"76자3787"},
  {date:"6/26(금)",group:"미디어",time:"10:40~11:00",seg:"그라운드 → 소선재",from:"언플러그드 그라운드",to:"소선재",veh:"76자3787"},
  {date:"6/26(금)",group:"미디어",time:"11:50~13:00",seg:"소선재 → 경복궁",from:"소선재",to:"경복궁",veh:"76자3787"},
  {date:"6/26(금)",group:"미디어",time:"15:30~16:00",seg:"경복궁 → 롯데몰",from:"경복궁",to:"롯데몰 김포점",veh:"76자3787"},
  {date:"6/24(수)",group:"고객/딜러",time:"12:00~12:30",seg:"김포 → 점심",from:"김포국제공항",to:"경복궁삼계탕 마곡점",veh:"78아8255"},
  {date:"6/24(수)",group:"고객/딜러",time:"13:20~14:00",seg:"점심 → 기아360",from:"경복궁삼계탕 마곡점",to:"기아360",veh:"78아8255"},
  {date:"6/24(수)",group:"고객/딜러",time:"14:40~15:30",seg:"기아360 → 본사",from:"기아360",to:"양재 본사",veh:"78아8255"},
  {date:"6/24(수)",group:"고객/딜러",time:"17:20~17:50",seg:"본사 → 갈비사랑",from:"양재 본사",to:"갈비사랑",veh:"78아8255"},
  {date:"6/25(목)",group:"고객/딜러",time:"08:00~09:30",seg:"호텔 → EVO Plant",from:"신라스테이 서초",to:"Autoland 화성",veh:"78아8255"},
  {date:"6/25(목)",group:"고객/딜러",time:"10:30~11:00",seg:"EVO Plant → PXC",from:"Autoland 화성",to:"PXC",veh:"78아8255"},
  {date:"6/26(금)",group:"고객/딜러",time:"08:00~08:30",seg:"호텔 → 본사",from:"신라스테이 서초",to:"양재 본사",veh:"78아8255"},
  {date:"6/26(금)",group:"고객/딜러",time:"10:00~10:50",seg:"본사 → 성수",from:"양재 본사",to:"언플러그드 그라운드",veh:"78아8255"},
  {date:"6/26(금)",group:"고객/딜러",time:"15:00~15:30",seg:"경복궁 → 강서점",from:"경복궁",to:"강서 플래그십스토어",veh:"78아8255"},
  {date:"6/26(금)",group:"고객/딜러",time:"16:00~16:20",seg:"강서점 → 롯데몰",from:"강서 플래그십스토어",to:"롯데몰 김포점",veh:"78아8255"},
];

export const GUESTS76 = [
  "Shinichi Suzuki","Takashi Kaneko","Shinya Yamamoto","Akira Takahashi","Akiko Hashimoto",
  "Keiko Imai","Koki Ozawa","Kazuo Shimizu","Satoshi Shiomi","Yohei Hashimoto",
  "Kei Takeoka","Masamichi Ishii","Koji Ozawa","Yoshihiro Mori","Isamu Nakano",
  "Miyu Kojima","Risa Fujii","Yuuki Kono",
];

export const GUESTS78 = [
  "Naoto Ozawa","Ryo Takei","Reitaro Hayashi","Taiyo Miyata","Toshitsugu Shimoyamada",
  "Satoshi Tsuchio","Yu Inoue","Kimihide Niwano","Yoichi Minagawa","Takahiro Misawa",
  "Kohei Suzuki","Koken Sonan","Masato Taira","Chikako Iyoshi","Yujin Momota",
  "Shin Ishihara","Atsunori Furuta","Yuki Tsukamoto","Kyohei Nakano","Ryosuke Morishita",
  "Tomonori Sugimasa",
];

export const INITIAL_TODOS: TodoItem[] = [
  {id:1,title:"픽업버스 미팅 운영/인솔 / 장소: 김포국제공항",day:"622",time:"12:00",owner:"채동",pri:"일반",group:"다이렉트카즈",done:false,note:"픽업버스 미팅"},
  {id:2,title:"기아버스 미팅 운영/인솔 / 장소: 기아 본사",day:"623",time:"08:00",owner:"채동",pri:"일반",group:"다이렉트카즈",done:false,note:"기아버스 미팅"},
  {id:3,title:"기아본사 → 동대문 호텔 운영/인솔 / 장소: 이동",day:"623",time:"08:00",owner:"채동",pri:"일반",group:"다이렉트카즈",done:false,note:"기아본사 → 동대문 호텔"},
  {id:4,title:"버스 탑승 운영/인솔 / 장소: 동대문 호텔(트레블로지)",day:"623",time:"08:40",owner:"채동",pri:"일반",group:"다이렉트카즈",done:false,note:"버스 탑승"},
  {id:5,title:"동대문 호텔 → PXC 운영/인솔 / 장소: 이동",day:"623",time:"09:00",owner:"채동",pri:"일반",group:"다이렉트카즈",done:false,note:"동대문 호텔 → PXC"},
  {id:6,title:"PXC견학 운영/인솔 / 장소: PXC",day:"623",time:"10:30",owner:"채동",pri:"일반",group:"다이렉트카즈",done:false,note:"PXC견학"},
  {id:7,title:"PXC → 양평해장국 화성우정점 운영/인솔 / 장소: 이동",day:"623",time:"11:00",owner:"채동",pri:"일반",group:"다이렉트카즈",done:false,note:"PXC → 양평해장국 화성우정점"},
  {id:8,title:"점심식사 운영/인솔 / 장소: 양평해장국 화성우정점",day:"623",time:"11:40",owner:"채동",pri:"일반",group:"다이렉트카즈",done:false,note:"점심식사"},
  {id:9,title:"양평해장국 화성우정점 → 화성오토랜드 EVO EAST 운영/인솔 / 장소: 이동",day:"623",time:"12:20",owner:"채동",pri:"일반",group:"다이렉트카즈",done:false,note:"양평해장국 화성우정점 → 화성오토랜드 EVO EAST"},
  {id:10,title:"화성오토랜드 EVO EAST견학 운영/인솔 / 장소: 화성오토랜드 EVO EAST",day:"623",time:"12:30",owner:"채동",pri:"일반",group:"다이렉트카즈",done:false,note:"화성오토랜드 EVO EAST견학"},
  {id:11,title:"화성오토랜드 EVO EAST견학 운영/인솔 / 장소: 화성오토랜드 EVO EAST",day:"623",time:"12:30",owner:"황제",pri:"일반",group:"다이렉트카즈",done:false,note:"화성오토랜드 EVO EAST견학"},
  {id:12,title:"화성오토랜드 EVO EAST → 동대문호텔 운영/인솔 / 장소: 이동",day:"623",time:"13:30",owner:"채동",pri:"일반",group:"다이렉트카즈",done:false,note:"화성오토랜드 EVO EAST → 동대문호텔"},
  {id:13,title:"버스 하차 운영/인솔 / 장소: 동대문 호텔(트레블로지)",day:"623",time:"15:10",owner:"채동",pri:"일반",group:"다이렉트카즈",done:false,note:"버스 하차"},
  {id:14,title:"동대문호텔 → 기아본사 운영/인솔 / 장소: 이동",day:"623",time:"15:30",owner:"채동",pri:"일반",group:"다이렉트카즈",done:false,note:"동대문호텔 → 기아본사"},
  {id:15,title:"픽업버스 미팅 운영/인솔 / 장소: 동대문 호텔(트레블로지)",day:"624",time:"09:50",owner:"채동",pri:"일반",group:"다이렉트카즈",done:false,note:"픽업버스 미팅"},
  {id:16,title:"버스 탑승 운영/인솔 / 장소: 동대문 호텔(트레블로지)",day:"624",time:"09:50",owner:"채동",pri:"일반",group:"다이렉트카즈",done:false,note:"버스 탑승"},
  {id:17,title:"[공통] 입국 - 미디어 마중 / 장소: 김포국제공항",day:"624",time:"12:00",owner:"도쿠나가",pri:"일반",group:"공통",done:false,note:"[공통] 입국"},
  {id:18,title:"[공통] 입국 - 고객 마중 / 장소: 김포국제공항",day:"624",time:"12:00",owner:"사와다",pri:"일반",group:"공통",done:false,note:"[공통] 입국"},
  {id:19,title:"[공통] 입국 - 전 인원 마중 / 장소: 김포국제공항",day:"624",time:"12:00",owner:"황제",pri:"일반",group:"공통",done:false,note:"[공통] 입국"},
  {id:20,title:"[고] 점심 식사 - 점심 식사 / 장소: 경복궁 삼계탕 마곡점",day:"624",time:"12:30",owner:"황제",pri:"일반",group:"고객/딜러",done:false,note:"[고] 점심 식사"},
  {id:21,title:"[미] 점심 식사 - 점심 식사 / 장소: 능이향 용인 양지본점",day:"624",time:"13:00",owner:"도쿠나가",pri:"일반",group:"미디어",done:false,note:"[미] 점심 식사"},
  {id:22,title:"[고] 기아360 - 도슨트 투어 동시통역 / 장소: 기아360",day:"624",time:"14:00",owner:"사와다",pri:"일반",group:"고객/딜러",done:false,note:"[고] 기아360"},
  {id:23,title:"하타다 본부장 미팅 - 미팅 참석 / 장소: 본사 지하 1층",day:"624",time:"14:00",owner:"김기순",pri:"일반",group:"공통",done:false,note:"하타다 본부장 미팅"},
  {id:24,title:"하타다 본부장 미팅 - 컨퍼런스 사전 준비 / 장소: 본사 지하 1층",day:"624",time:"14:00",owner:"최석훈",pri:"중요",group:"공통",done:false,note:"하타다 본부장 미팅"},
  {id:25,title:"[미] 비전스퀘어 - 도슨트 투어 동시통역 / 장소: 비전스퀘어",day:"624",time:"14:30",owner:"도쿠나가",pri:"일반",group:"미디어",done:false,note:"[미] 비전스퀘어"},
  {id:26,title:"[미] 비전스퀘어 - VIP 출입 지원 (표찰 배부) / 장소: 비전스퀘어",day:"624",time:"14:30",owner:"최석훈",pri:"긴급",group:"미디어",done:false,note:"[미] 비전스퀘어"},
  {id:27,title:"[고] 컨퍼런스 - 컨퍼런스 발표 / 장소: 본사 3층 세미나룸",day:"624",time:"15:30",owner:"김기순",pri:"일반",group:"고객/딜러",done:false,note:"[고] 컨퍼런스"},
  {id:28,title:"[고] 컨퍼런스 - 컨퍼런스 PPT / 장소: 본사 3층 세미나룸",day:"624",time:"15:30",owner:"사와다",pri:"일반",group:"고객/딜러",done:false,note:"[고] 컨퍼런스"},
  {id:29,title:"[고] 컨퍼런스 - VIP 출입 지원 / 컨퍼런스 음향/조명 / 장소: 본사 3층 세미나룸",day:"624",time:"15:30",owner:"최석훈",pri:"긴급",group:"고객/딜러",done:false,note:"[고] 컨퍼런스"},
  {id:30,title:"[고] 컨퍼런스 - 컨퍼런스 사회 / 장소: 본사 3층 세미나룸",day:"624",time:"15:30",owner:"황제",pri:"일반",group:"고객/딜러",done:false,note:"[고] 컨퍼런스"},
  {id:31,title:"[고] 본사 투어 & 휴식 - 투어 설명 통역 / 장소: 본사 로비",day:"624",time:"16:10",owner:"사와다",pri:"일반",group:"고객/딜러",done:false,note:"[고] 본사 투어 & 휴식"},
  {id:32,title:"[고] 본사 투어 & 휴식 - 투어 설명 / 장소: 본사 로비",day:"624",time:"16:10",owner:"채동",pri:"일반",group:"고객/딜러",done:false,note:"[고] 본사 투어 & 휴식"},
  {id:33,title:"[미] 컨퍼런스 - 컨퍼런스 발표 / 장소: 본사 그랜드홀",day:"624",time:"16:30",owner:"김기순",pri:"일반",group:"미디어",done:false,note:"[미] 컨퍼런스"},
  {id:34,title:"[미] 컨퍼런스 - 컨퍼런스 PPT / 장소: 본사 그랜드홀",day:"624",time:"16:30",owner:"도쿠나가",pri:"일반",group:"미디어",done:false,note:"[미] 컨퍼런스"},
  {id:35,title:"[미] 컨퍼런스 - VIP 출입 지원 (표찰 배부) / 장소: 본사 그랜드홀",day:"624",time:"16:30",owner:"채동",pri:"긴급",group:"미디어",done:false,note:"[미] 컨퍼런스"},
  {id:36,title:"[미] 컨퍼런스 - 컨퍼런스 음향/조명 / 장소: 본사 그랜드홀",day:"624",time:"16:30",owner:"최석훈",pri:"일반",group:"미디어",done:false,note:"[미] 컨퍼런스"},
  {id:37,title:"[미] 컨퍼런스 - 컨퍼런스 사회 / 장소: 본사 그랜드홀",day:"624",time:"16:30",owner:"황제",pri:"일반",group:"미디어",done:false,note:"[미] 컨퍼런스"},
  {id:38,title:"[미] 본사 투어 - 투어 설명 통역 / 장소: 본사 로비",day:"624",time:"17:20",owner:"도쿠나가",pri:"일반",group:"미디어",done:false,note:"[미] 본사 투어"},
  {id:39,title:"[미] 본사 투어 - 투어 설명 / 장소: 본사 로비",day:"624",time:"17:20",owner:"채동",pri:"일반",group:"미디어",done:false,note:"[미] 본사 투어"},
  {id:40,title:"[고] 만찬 - 만찬 참석 / 장소: 갈비사랑",day:"624",time:"17:50",owner:"김기순",pri:"일반",group:"고객/딜러",done:false,note:"[고] 만찬"},
  {id:41,title:"[고] 만찬 - 만찬 참석 / 장소: 갈비사랑",day:"624",time:"17:50",owner:"사와다",pri:"일반",group:"고객/딜러",done:false,note:"[고] 만찬"},
  {id:42,title:"[고] 만찬 - 만찬 참석 / 장소: 갈비사랑",day:"624",time:"17:50",owner:"최석훈",pri:"일반",group:"고객/딜러",done:false,note:"[고] 만찬"},
  {id:43,title:"[고] 만찬 - 만찬 참석 / 장소: 갈비사랑",day:"624",time:"17:50",owner:"황제",pri:"일반",group:"고객/딜러",done:false,note:"[고] 만찬"},
  {id:44,title:"[미] 캐주얼 디너 - 디너 참석 / 장소: 한강유람선(여의도)",day:"624",time:"19:00",owner:"도쿠나가",pri:"일반",group:"미디어",done:false,note:"[미] 캐주얼 디너"},
  {id:45,title:"[미] 캐주얼 디너 - 디너 참석 / 장소: 한강유람선(여의도)",day:"624",time:"19:00",owner:"채동",pri:"일반",group:"미디어",done:false,note:"[미] 캐주얼 디너"},
  {id:46,title:"[고] 숙소 체크인 - 인솔 / 장소: 신라스테이 서초",day:"624",time:"20:00",owner:"사와다",pri:"중요",group:"고객/딜러",done:false,note:"[고] 숙소 체크인"},
  {id:47,title:"[미] 숙소 체크인 - 인솔 / 장소: 신라스테이 서초",day:"624",time:"21:20",owner:"도쿠나가",pri:"중요",group:"미디어",done:false,note:"[미] 숙소 체크인"},
  {id:48,title:"본사 투어 스크립트 입수",day:"624",time:"00:00",owner:"채동",pri:"일반",group:"공통",done:false,note:"마감일/시각 사용자 업데이트 반영"},
  {id:49,title:"본사 투어 동선 체크",day:"624",time:"00:00",owner:"채동",pri:"중요",group:"공통",done:false,note:"마감일/시각 사용자 업데이트 반영"},
  {id:50,title:"차량(버스/대행사) 출입 협조 (서관 앞 주차)",day:"624",time:"00:00",owner:"황제",pri:"긴급",group:"공통",done:false,note:"마감일/시각 사용자 업데이트 반영"},
  {id:51,title:"송수신기 대여",day:"624",time:"00:00",owner:"황제",pri:"일반",group:"공통",done:false,note:"마감일/시각 사용자 업데이트 반영"},
  {id:52,title:"[미] 호텔 출발 - 인솔 / 장소: 신라스테이 서초",day:"625",time:"07:00",owner:"도쿠나가",pri:"일반",group:"미디어",done:false,note:"[미] 호텔 출발"},
  {id:53,title:"[미] 호텔 출발 - 본사 이동 차량 픽업 / 장소: 신라스테이 서초",day:"625",time:"07:00",owner:"채동",pri:"일반",group:"미디어",done:false,note:"[미] 호텔 출발"},
  {id:54,title:"[미] 호텔 출발 - 공장 이동 / 장소: 신라스테이 서초",day:"625",time:"07:00",owner:"황제",pri:"일반",group:"미디어",done:false,note:"[미] 호텔 출발"},
  {id:55,title:"[고] 호텔 출발 - 인솔 / 장소: 신라스테이 서초",day:"625",time:"08:00",owner:"사와다",pri:"일반",group:"고객/딜러",done:false,note:"[고] 호텔 출발"},
  {id:56,title:"[고] 호텔 출발 - 연구소 패신저 PXC로 차량 탁송 지원 / 장소: 신라스테이 서초",day:"625",time:"08:00",owner:"채동",pri:"일반",group:"고객/딜러",done:false,note:"[고] 호텔 출발"},
  {id:57,title:"[고] 호텔 출발 - PXC 이동 / 장소: 신라스테이 서초",day:"625",time:"08:00",owner:"최석훈",pri:"일반",group:"고객/딜러",done:false,note:"[고] 호텔 출발"},
  {id:58,title:"[미] EVO Plant 도슨트 투어 - 미팅룸 셋팅 / 장소: Autoland 화성",day:"625",time:"08:30",owner:"최석훈",pri:"일반",group:"미디어",done:false,note:"[미] EVO Plant 도슨트 투어"},
  {id:59,title:"[미] EVO Plant 도슨트 투어 - 도슨트 투어 동시통역 / 장소: Autoland 화성",day:"625",time:"08:30",owner:"황제",pri:"일반",group:"미디어",done:false,note:"[미] EVO Plant 도슨트 투어"},
  {id:60,title:"[고] EVO Plant 도슨트 투어 - 차량 세차(09:00~) / 장소: Autoland 화성",day:"625",time:"09:30",owner:"채동",pri:"일반",group:"고객/딜러",done:false,note:"[고] EVO Plant 도슨트 투어"},
  {id:61,title:"[고] EVO Plant 도슨트 투어 - 코스 꼬깔콘 설치(10:00) / 장소: Autoland 화성",day:"625",time:"09:30",owner:"최석훈",pri:"일반",group:"고객/딜러",done:false,note:"[고] EVO Plant 도슨트 투어"},
  {id:62,title:"[고] EVO Plant 도슨트 투어 - 도슨트 투어 동시통역 / 장소: Autoland 화성",day:"625",time:"09:30",owner:"황제",pri:"일반",group:"고객/딜러",done:false,note:"[고] EVO Plant 도슨트 투어"},
  {id:63,title:"[미] PXC 투어, PV5 시승 - 시승 설명 통역, 시승 운영 / 장소: PXC",day:"625",time:"10:00",owner:"도쿠나가",pri:"일반",group:"미디어",done:false,note:"[미] PXC 투어, PV5 시승"},
  {id:64,title:"[미] PXC 투어, PV5 시승 - 개별 식사 후 연구소 이동 / 장소: PXC",day:"625",time:"10:00",owner:"채동",pri:"일반",group:"미디어",done:false,note:"[미] PXC 투어, PV5 시승"},
  {id:65,title:"[미] PXC 투어, PV5 시승 - 시승 설명 / 장소: PXC",day:"625",time:"10:00",owner:"최석훈",pri:"일반",group:"미디어",done:false,note:"[미] PXC 투어, PV5 시승"},
  {id:66,title:"[미] PXC 투어, PV5 시승 - 시승 운영 / 장소: PXC",day:"625",time:"10:00",owner:"황제",pri:"일반",group:"미디어",done:false,note:"[미] PXC 투어, PV5 시승"},
  {id:67,title:"[고] PXC 투어, PV5 시승 - 시승 설명 통역, 시승 운영 / 장소: PXC",day:"625",time:"11:00",owner:"사와다",pri:"일반",group:"고객/딜러",done:false,note:"[고] PXC 투어, PV5 시승"},
  {id:68,title:"[고] PXC 투어, PV5 시승 - 시승 설명 / 장소: PXC",day:"625",time:"11:00",owner:"최석훈",pri:"일반",group:"고객/딜러",done:false,note:"[고] PXC 투어, PV5 시승"},
  {id:69,title:"[고] PXC 투어, PV5 시승 - 시승 운영 / 장소: PXC",day:"625",time:"11:00",owner:"황제",pri:"일반",group:"고객/딜러",done:false,note:"[고] PXC 투어, PV5 시승"},
  {id:70,title:"[미] 점심 식사 - 인솔 / 점심 식사 / 장소: 롤링힐스",day:"625",time:"12:00",owner:"도쿠나가",pri:"일반",group:"미디어",done:false,note:"[미] 점심 식사"},
  {id:71,title:"[미] 점심 식사 - 시승로 정리 / 차량 용달 / 장소: 롤링힐스",day:"625",time:"12:00",owner:"최석훈",pri:"일반",group:"미디어",done:false,note:"[미] 점심 식사"},
  {id:72,title:"[미] 점심 식사 - 개별 식사 후 연구소 이동 / 장소: 롤링힐스",day:"625",time:"12:00",owner:"황제",pri:"일반",group:"미디어",done:false,note:"[미] 점심 식사"},
  {id:73,title:"[고] 점심 식사 - 인솔 / 점심 식사 / 장소: 롤링힐스",day:"625",time:"13:00",owner:"사와다",pri:"일반",group:"고객/딜러",done:false,note:"[고] 점심 식사"},
  {id:74,title:"[고] 점심 식사 - 개별 식사 후 본사 이동 / 장소: 롤링힐스",day:"625",time:"13:00",owner:"최석훈",pri:"일반",group:"고객/딜러",done:false,note:"[고] 점심 식사"},
  {id:75,title:"[미] 고속주행 - 고속주행 운영 / 장소: 연구소 주행시험장",day:"625",time:"13:30",owner:"도쿠나가",pri:"일반",group:"미디어",done:false,note:"[미] 고속주행"},
  {id:76,title:"[미] 고속주행 - 고속주행 운영 / 장소: 연구소 주행시험장",day:"625",time:"13:30",owner:"채동",pri:"일반",group:"미디어",done:false,note:"[미] 고속주행"},
  {id:77,title:"[공통] 열에너지시험 관람 - 본사 복귀 후 애드기어 픽업 / 장소: 연구소 열에너지시험동",day:"625",time:"14:30",owner:"채동",pri:"일반",group:"공통",done:false,note:"[공통] 열에너지시험 관람"},
  {id:78,title:"[공통] 열에너지시험 관람 - 관람 통역 / 장소: 연구소 열에너지시험동",day:"625",time:"14:30",owner:"황제",pri:"일반",group:"공통",done:false,note:"[공통] 열에너지시험 관람"},
  {id:79,title:"[공통] 풍동 관람 - 패신저(캠핑용) 1대 픽업 / 장소: 연구소 공력개발동",day:"625",time:"15:15",owner:"채동",pri:"일반",group:"공통",done:false,note:"[공통] 풍동 관람"},
  {id:80,title:"[공통] 풍동 관람 - 관람 통역 / 장소: 연구소 공력개발동",day:"625",time:"15:15",owner:"황제",pri:"일반",group:"공통",done:false,note:"[공통] 풍동 관람"},
  {id:81,title:"[고] 캐주얼디너 - 디너 참석 / 장소: 교촌필방",day:"625",time:"18:00",owner:"사와다",pri:"일반",group:"고객/딜러",done:false,note:"[고] 캐주얼디너"},
  {id:82,title:"[고] 캐주얼디너 - 디너 참석 / 장소: 교촌필방",day:"625",time:"18:00",owner:"황제",pri:"일반",group:"고객/딜러",done:false,note:"[고] 캐주얼디너"},
  {id:83,title:"[미] 만찬 - 만찬 참석 / 장소: 삼원가든",day:"625",time:"18:00",owner:"김기순",pri:"일반",group:"미디어",done:false,note:"[미] 만찬"},
  {id:84,title:"[미] 만찬 - 만찬 참석 / 장소: 삼원가든",day:"625",time:"18:00",owner:"도쿠나가",pri:"일반",group:"미디어",done:false,note:"[미] 만찬"},
  {id:85,title:"[미] 만찬 - 만찬 참석 / 장소: 삼원가든",day:"625",time:"18:00",owner:"최석훈",pri:"일반",group:"미디어",done:false,note:"[미] 만찬"},
  {id:86,title:"[고] 숙소 도착 - 인솔 / 장소: 신라스테이 서초",day:"625",time:"20:00",owner:"사와다",pri:"일반",group:"고객/딜러",done:false,note:"[고] 숙소 도착"},
  {id:87,title:"[미] 숙소 도착 - 인솔 / 장소: 신라스테이 서초",day:"625",time:"20:30",owner:"도쿠나가",pri:"일반",group:"미디어",done:false,note:"[미] 숙소 도착"},
  {id:88,title:"[미] 숙소 도착 - 캠핑카 전시 및 애드기어 설치 / 장소: 신라스테이 서초",day:"625",time:"20:30",owner:"채동",pri:"일반",group:"미디어",done:false,note:"[미] 숙소 도착"},
  {id:89,title:"[인] 차박 장소 도착 - 숙소(이천) 도착, 캠핑 안내 / 장소: 여주 수담제",day:"625",time:"21:00",owner:"채동",pri:"일반",group:"미디어",done:false,note:"[인] 차박 장소 도착"},
  {id:90,title:"PV5 캠핑카 대여 최종 확인 및 견적 이든 전달",day:"625",time:"00:00",owner:"채동",pri:"중요",group:"미디어",done:false,note:"마감일/시각 사용자 업데이트 반영"},
  {id:91,title:"용달 차량 남양연구소 출입 조치",day:"625",time:"00:00",owner:"채동",pri:"긴급",group:"미디어",done:false,note:"마감일/시각 사용자 업데이트 반영"},
  {id:92,title:"PPL 등 최종 협의",day:"625",time:"00:00",owner:"황제",pri:"일반",group:"미디어",done:false,note:"마감일/시각 사용자 업데이트 반영"},
  {id:93,title:"애드기어 용달 및 본사 출입 어레인지",day:"625",time:"00:00",owner:"황제",pri:"긴급",group:"미디어",done:false,note:"마감일/시각 사용자 업데이트 반영"},
  {id:94,title:"PV5 캠핑카 대여 최종 확인 및 견적 이든 전달",day:"625",time:"00:00",owner:"황제",pri:"중요",group:"미디어",done:false,note:"마감일/시각 사용자 업데이트 반영"},
  {id:95,title:"RHD 남양연구소 반환 용달 어레인지",day:"625",time:"00:00",owner:"황제",pri:"일반",group:"미디어",done:false,note:"마감일/시각 사용자 업데이트 반영"},
  {id:96,title:"RHD 차량 2대(패신저, 카고) 09시까지 용달 도착 어레인지",day:"625",time:"00:00",owner:"채동",pri:"일반",group:"공통",done:false,note:"마감일/시각 사용자 업데이트 반영"},
  {id:97,title:"용달 기사 Autoland 화성 및 남양연구소 출입 신청",day:"625",time:"00:00",owner:"채동",pri:"긴급",group:"공통",done:false,note:"마감일/시각 사용자 업데이트 반영"},
  {id:98,title:"고속주행로 시승 순서 설정",day:"625",time:"00:00",owner:"채동",pri:"일반",group:"공통",done:false,note:"마감일/시각 사용자 업데이트 반영"},
  {id:99,title:"Autoland 화성 출입 더블 체크",day:"625",time:"00:00",owner:"황제",pri:"긴급",group:"공통",done:false,note:"마감일/시각 사용자 업데이트 반영"},
  {id:100,title:"스팀세차 기사 어레인지 (09시까지 PXC 도착, 3대 세차)",day:"625",time:"00:00",owner:"황제",pri:"일반",group:"공통",done:false,note:"마감일/시각 사용자 업데이트 반영"},
  {id:101,title:"스팀세차 기사 PXC 출입 어레인지",day:"625",time:"00:00",owner:"황제",pri:"긴급",group:"공통",done:false,note:"마감일/시각 사용자 업데이트 반영"},
  {id:102,title:"시승 코스 설명 자료 작성",day:"625",time:"00:00",owner:"황제",pri:"일반",group:"공통",done:false,note:"마감일/시각 사용자 업데이트 반영"},
  {id:103,title:"남양연구소 소개 자료 작성",day:"625",time:"00:00",owner:"황제",pri:"일반",group:"공통",done:false,note:"마감일/시각 사용자 업데이트 반영"},
  {id:104,title:"RHD 카고 Autoland 화성으로 용달 어레인지 (시승 종료 후)",day:"625",time:"00:00",owner:"황제",pri:"일반",group:"공통",done:false,note:"마감일/시각 사용자 업데이트 반영"},
  {id:105,title:"Autoland 화성 용달 기사 출입 어레인지",day:"625",time:"00:00",owner:"황제",pri:"긴급",group:"공통",done:false,note:"마감일/시각 사용자 업데이트 반영"},
  {id:106,title:"RHD 패신저 수담재로 용달 어레인지 (시승 종료 후)",day:"625",time:"00:00",owner:"황제",pri:"일반",group:"공통",done:false,note:"마감일/시각 사용자 업데이트 반영"},
  {id:107,title:"남양연구소 출입 더블 체크",day:"625",time:"00:00",owner:"황제",pri:"긴급",group:"공통",done:false,note:"마감일/시각 사용자 업데이트 반영"},
  {id:108,title:"풍동 및 열에너지시험장 사전 답사 및 협의",day:"625",time:"00:00",owner:"황제",pri:"일반",group:"공통",done:false,note:"마감일/시각 사용자 업데이트 반영"},
  {id:109,title:"풍동 설명자료 업데이트 사항 확인 및 일본어 번역",day:"625",time:"00:00",owner:"황제",pri:"중요",group:"공통",done:false,note:"마감일/시각 사용자 업데이트 반영"},
  {id:110,title:"열에너지 설명자료 업데이트 사항 확인 및 일본어 번역",day:"625",time:"00:00",owner:"황제",pri:"중요",group:"공통",done:false,note:"마감일/시각 사용자 업데이트 반영"},
  {id:111,title:"[고] 호텔 출발 - 인솔 / 장소: 신라스테이 서초",day:"626",time:"08:00",owner:"사와다",pri:"일반",group:"고객/딜러",done:false,note:"[고] 호텔 출발"},
  {id:112,title:"[고] 비즈니스 미팅 - 미팅 참석 / 장소: 본사 2층 C존",day:"626",time:"08:30",owner:"김기순",pri:"일반",group:"고객/딜러",done:false,note:"[고] 비즈니스 미팅"},
  {id:113,title:"[고] 비즈니스 미팅 - 미팅 참석 / 장소: 본사 2층 C존",day:"626",time:"08:30",owner:"사와다",pri:"일반",group:"고객/딜러",done:false,note:"[고] 비즈니스 미팅"},
  {id:114,title:"[고] 비즈니스 미팅 - 캠핑장 정리 / 본사 복귀 후 애드기어 반납 / 장소: 본사 2층 C존",day:"626",time:"08:30",owner:"채동",pri:"일반",group:"고객/딜러",done:false,note:"[고] 비즈니스 미팅"},
  {id:115,title:"[고] 비즈니스 미팅 - 미팅 대기자 대응 / 장소: 본사 2층 C존",day:"626",time:"08:30",owner:"최석훈",pri:"일반",group:"고객/딜러",done:false,note:"[고] 비즈니스 미팅"},
  {id:116,title:"[고] 비즈니스 미팅 - 언플러그드 이동 / 장소: 본사 2층 C존",day:"626",time:"08:30",owner:"황제",pri:"일반",group:"고객/딜러",done:false,note:"[고] 비즈니스 미팅"},
  {id:117,title:"[미] 호텔 출발 - 인솔 / 장소: 신라스테이 서초",day:"626",time:"09:30",owner:"도쿠나가",pri:"일반",group:"미디어",done:false,note:"[미] 호텔 출발"},
  {id:118,title:"[미] EV 전시 관람 - 전시 안내 / 통역 / 장소: 언플러그드 그라운드",day:"626",time:"10:00",owner:"도쿠나가",pri:"일반",group:"미디어",done:false,note:"[미] EV 전시 관람"},
  {id:119,title:"[미] EV 전시 관람 - 전시 및 카페 안내 / 장소: 언플러그드 그라운드",day:"626",time:"10:00",owner:"황제",pri:"일반",group:"미디어",done:false,note:"[미] EV 전시 관람"},
  {id:120,title:"[고] EV 전시 관람 - 전시 안내 / 통역 / 장소: 언플러그드 그라운드",day:"626",time:"10:50",owner:"사와다",pri:"일반",group:"고객/딜러",done:false,note:"[고] EV 전시 관람"},
  {id:121,title:"[미] 점심 식사 - 점심 식사 / 장소: 미정",day:"626",time:"11:00",owner:"도쿠나가",pri:"일반",group:"미디어",done:false,note:"[미] 점심 식사"},
  {id:122,title:"[고] 점심 식사 - 점심 식사 / 장소: 미정",day:"626",time:"11:50",owner:"사와다",pri:"일반",group:"고객/딜러",done:false,note:"[고] 점심 식사"},
  {id:123,title:"[고] 점심 식사 - 점심 식사 / 장소: 미정",day:"626",time:"11:50",owner:"황제",pri:"일반",group:"고객/딜러",done:false,note:"[고] 점심 식사"},
  {id:124,title:"[미] 경복궁 + 문화체험 - 현장 대기 / 장소: 종로",day:"626",time:"13:00",owner:"도쿠나가",pri:"일반",group:"미디어",done:false,note:"[미] 경복궁 + 문화체험"},
  {id:125,title:"[고] 경복궁 - 현장 대기 / 장소: 종로",day:"626",time:"13:30",owner:"사와다",pri:"일반",group:"고객/딜러",done:false,note:"[고] 경복궁"},
  {id:126,title:"[고] 경복궁 - 현장 대기 / 장소: 종로",day:"626",time:"13:30",owner:"황제",pri:"일반",group:"고객/딜러",done:false,note:"[고] 경복궁"},
  {id:127,title:"[고] 판매점 견학 - 인솔 / 장소: 강서 플래그십스토어",day:"626",time:"15:30",owner:"사와다",pri:"일반",group:"고객/딜러",done:false,note:"[고] 판매점 견학"},
  {id:128,title:"[고] 판매점 견학 - 딜러 견학 안내 / 장소: 강서 플래그십스토어",day:"626",time:"15:30",owner:"황제",pri:"일반",group:"고객/딜러",done:false,note:"[고] 판매점 견학"},
  {id:129,title:"[미] 롯데몰 도착 - 인솔 / 장소: 롯데몰 김포점",day:"626",time:"16:00",owner:"도쿠나가",pri:"일반",group:"미디어",done:false,note:"[미] 롯데몰 도착"},
  {id:130,title:"[고] 롯데몰 도착 - 인솔 / 장소: 롯데몰 김포점",day:"626",time:"16:20",owner:"사와다",pri:"일반",group:"고객/딜러",done:false,note:"[고] 롯데몰 도착"},
  {id:131,title:"고객 비즈니스 미팅 자료 작성",day:"626",time:"00:00",owner:"채동",pri:"일반",group:"공통",done:false,note:"마감일/시각 사용자 업데이트 반영"},
  {id:132,title:"고객 비즈니스 미팅 자료 작성",day:"626",time:"00:00",owner:"최석훈",pri:"일반",group:"공통",done:false,note:"마감일/시각 사용자 업데이트 반영"},
  {id:133,title:"C존 외 타 장소 유무 확인",day:"626",time:"00:00",owner:"황제",pri:"중요",group:"공통",done:false,note:"마감일/시각 사용자 업데이트 반영"},
  {id:134,title:"언플러그드 그라운드 운영 매니저에게 장소 소개 요청",day:"626",time:"00:00",owner:"황제",pri:"일반",group:"공통",done:false,note:"마감일/시각 사용자 업데이트 반영"},
  {id:135,title:"경복궁 투어해설사 섭외 완료 여부 확인",day:"626",time:"00:00",owner:"황제",pri:"중요",group:"공통",done:false,note:"마감일/시각 사용자 업데이트 반영"},
  {id:136,title:"문화체험 섭외 완료 여부 확인",day:"626",time:"00:00",owner:"황제",pri:"중요",group:"공통",done:false,note:"마감일/시각 사용자 업데이트 반영"},
  {id:137,title:"강서 플래그십스토어 지점장님께 리마인드 메일",day:"626",time:"00:00",owner:"황제",pri:"일반",group:"공통",done:false,note:"마감일/시각 사용자 업데이트 반영"},
];

// ─── Full Program Schedule ────────────────────────────────────────────────────
export type ScheduleItem = {
  day: string;
  time: string;
  group: string;
  program: string;
  location: string;
  type: "이동" | "식사" | "행사" | "시승" | "견학" | "미팅" | "숙박";
};

export const SCHEDULE_ITEMS: ScheduleItem[] = [
  // ── 6/22 다이렉트카즈 사원여행 1일차 ──────────────────────────────────────
  {day:"622",time:"12:00",group:"다이렉트카즈",program:"픽업버스 미팅",location:"김포국제공항",type:"이동"},
  {day:"622",time:"12:30",group:"다이렉트카즈",program:"김포 → 동대문 호텔 이동",location:"동대문 호텔(트레블로지)",type:"이동"},
  // ── 6/23 다이렉트카즈 사원여행 2일차 ──────────────────────────────────────
  {day:"623",time:"08:00",group:"다이렉트카즈",program:"기아버스 미팅",location:"기아 본사",type:"미팅"},
  {day:"623",time:"08:40",group:"다이렉트카즈",program:"버스 탑승",location:"동대문 호텔(트레블로지)",type:"이동"},
  {day:"623",time:"09:00",group:"다이렉트카즈",program:"동대문 호텔 → PXC 이동",location:"PXC",type:"이동"},
  {day:"623",time:"10:30",group:"다이렉트카즈",program:"PXC 견학",location:"PXC",type:"견학"},
  {day:"623",time:"11:40",group:"다이렉트카즈",program:"점심 식사",location:"양평해장국 화성우정점",type:"식사"},
  {day:"623",time:"12:30",group:"다이렉트카즈",program:"EVO EAST 견학",location:"화성오토랜드 EVO EAST",type:"견학"},
  {day:"623",time:"13:30",group:"다이렉트카즈",program:"EVO EAST → 동대문 호텔 이동",location:"동대문 호텔(트레블로지)",type:"이동"},
  {day:"623",time:"15:10",group:"다이렉트카즈",program:"버스 하차 / 자유시간",location:"동대문 호텔(트레블로지)",type:"행사"},
  // ── 6/24 다이렉트카즈 사원여행 3일차 ──────────────────────────────────────
  {day:"624",time:"09:50",group:"다이렉트카즈",program:"버스 탑승 출발",location:"동대문 호텔(트레블로지)",type:"이동"},
  // ── 6/24 공통 (미디어 + 고객/딜러) ────────────────────────────────────────
  {day:"624",time:"12:00",group:"공통",program:"입국 마중",location:"김포국제공항",type:"행사"},
  {day:"624",time:"14:00",group:"공통",program:"하타다 본부장 미팅",location:"기아 본사 지하 1층",type:"미팅"},
  // ── 6/24 고객/딜러 ─────────────────────────────────────────────────────────
  {day:"624",time:"12:30",group:"고객/딜러",program:"점심 식사",location:"경복궁 삼계탕 마곡점",type:"식사"},
  {day:"624",time:"13:20",group:"고객/딜러",program:"점심 → 기아360 이동",location:"기아360",type:"이동"},
  {day:"624",time:"14:00",group:"고객/딜러",program:"기아360 도슨트 투어",location:"기아360",type:"견학"},
  {day:"624",time:"14:40",group:"고객/딜러",program:"기아360 → 기아 본사 이동",location:"기아 본사",type:"이동"},
  {day:"624",time:"15:30",group:"고객/딜러",program:"컨퍼런스",location:"본사 3층 세미나룸",type:"행사"},
  {day:"624",time:"16:10",group:"고객/딜러",program:"본사 투어 & 휴식",location:"본사 로비",type:"견학"},
  {day:"624",time:"17:20",group:"고객/딜러",program:"본사 → 갈비사랑 이동",location:"갈비사랑",type:"이동"},
  {day:"624",time:"17:50",group:"고객/딜러",program:"만찬",location:"갈비사랑",type:"식사"},
  {day:"624",time:"20:00",group:"고객/딜러",program:"숙소 체크인",location:"신라스테이 서초",type:"숙박"},
  // ── 6/24 미디어 ────────────────────────────────────────────────────────────
  {day:"624",time:"12:00",group:"미디어",program:"공항 픽업",location:"김포국제공항",type:"이동"},
  {day:"624",time:"12:00",group:"미디어",program:"김포 → 용인 이동",location:"용인",type:"이동"},
  {day:"624",time:"13:00",group:"미디어",program:"점심 식사",location:"능이향 용인 양지본점",type:"식사"},
  {day:"624",time:"14:00",group:"미디어",program:"용인 → 비전스퀘어 이동",location:"비전스퀘어",type:"이동"},
  {day:"624",time:"14:30",group:"미디어",program:"비전스퀘어 도슨트 투어",location:"비전스퀘어",type:"견학"},
  {day:"624",time:"15:10",group:"미디어",program:"비전스퀘어 → 기아 본사 이동",location:"기아 본사",type:"이동"},
  {day:"624",time:"16:30",group:"미디어",program:"컨퍼런스",location:"본사 그랜드홀",type:"행사"},
  {day:"624",time:"17:20",group:"미디어",program:"본사 투어",location:"본사 로비",type:"견학"},
  {day:"624",time:"17:50",group:"미디어",program:"본사 → 여의도 이동",location:"한강 여의도",type:"이동"},
  {day:"624",time:"19:00",group:"미디어",program:"캐주얼 디너",location:"한강유람선(여의도)",type:"식사"},
  {day:"624",time:"20:30",group:"미디어",program:"여의도 → 신라스테이 이동",location:"신라스테이 서초",type:"이동"},
  {day:"624",time:"21:20",group:"미디어",program:"숙소 체크인",location:"신라스테이 서초",type:"숙박"},
  // ── 6/25 미디어 ────────────────────────────────────────────────────────────
  {day:"625",time:"07:00",group:"미디어",program:"호텔 출발 / 화성 이동",location:"신라스테이 서초",type:"이동"},
  {day:"625",time:"08:30",group:"미디어",program:"EVO Plant 도슨트 투어",location:"Autoland 화성",type:"견학"},
  {day:"625",time:"09:30",group:"미디어",program:"화성 → PXC 이동",location:"PXC",type:"이동"},
  {day:"625",time:"10:00",group:"미디어",program:"PXC 투어 / PV5 시승",location:"PXC",type:"시승"},
  {day:"625",time:"11:30",group:"미디어",program:"PXC → 롤링힐스 이동",location:"롤링힐스",type:"이동"},
  {day:"625",time:"12:00",group:"미디어",program:"점심 식사",location:"롤링힐스",type:"식사"},
  {day:"625",time:"13:30",group:"미디어",program:"고속주행",location:"연구소 주행시험장",type:"시승"},
  {day:"625",time:"14:30",group:"미디어",program:"열에너지시험 관람",location:"연구소 열에너지시험동",type:"견학"},
  {day:"625",time:"15:15",group:"미디어",program:"풍동 관람",location:"연구소 공력개발동",type:"견학"},
  {day:"625",time:"15:45",group:"미디어",program:"화성 → 서울 이동",location:"서울",type:"이동"},
  {day:"625",time:"18:00",group:"미디어",program:"만찬",location:"삼원가든",type:"식사"},
  {day:"625",time:"20:30",group:"미디어",program:"숙소 도착",location:"신라스테이 서초",type:"숙박"},
  {day:"625",time:"21:00",group:"미디어",program:"차박 (인플루언서)",location:"여주 수담재",type:"숙박"},
  // ── 6/25 고객/딜러 ─────────────────────────────────────────────────────────
  {day:"625",time:"08:00",group:"고객/딜러",program:"호텔 출발 / EVO Plant 이동",location:"신라스테이 서초",type:"이동"},
  {day:"625",time:"09:30",group:"고객/딜러",program:"EVO Plant 도슨트 투어",location:"Autoland 화성",type:"견학"},
  {day:"625",time:"10:30",group:"고객/딜러",program:"EVO Plant → PXC 이동",location:"PXC",type:"이동"},
  {day:"625",time:"11:00",group:"고객/딜러",program:"PXC 투어 / PV5 시승",location:"PXC",type:"시승"},
  {day:"625",time:"12:30",group:"고객/딜러",program:"PXC → 롤링힐스 이동",location:"롤링힐스",type:"이동"},
  {day:"625",time:"13:00",group:"고객/딜러",program:"점심 식사",location:"롤링힐스",type:"식사"},
  {day:"625",time:"14:30",group:"고객/딜러",program:"열에너지시험 관람",location:"연구소 열에너지시험동",type:"견학"},
  {day:"625",time:"15:15",group:"고객/딜러",program:"풍동 관람",location:"연구소 공력개발동",type:"견학"},
  {day:"625",time:"16:00",group:"고객/딜러",program:"화성 → 서울 이동",location:"서울",type:"이동"},
  {day:"625",time:"18:00",group:"고객/딜러",program:"캐주얼 디너",location:"교촌필방",type:"식사"},
  {day:"625",time:"20:00",group:"고객/딜러",program:"숙소 도착",location:"신라스테이 서초",type:"숙박"},
  // ── 6/26 미디어 ────────────────────────────────────────────────────────────
  {day:"626",time:"09:30",group:"미디어",program:"호텔 출발",location:"신라스테이 서초",type:"이동"},
  {day:"626",time:"10:00",group:"미디어",program:"EV 전시 관람",location:"언플러그드 그라운드",type:"견학"},
  {day:"626",time:"10:40",group:"미디어",program:"그라운드 → 소선재 이동",location:"소선재",type:"이동"},
  {day:"626",time:"11:00",group:"미디어",program:"점심 식사",location:"소선재",type:"식사"},
  {day:"626",time:"11:50",group:"미디어",program:"소선재 → 경복궁 이동",location:"경복궁",type:"이동"},
  {day:"626",time:"13:00",group:"미디어",program:"경복궁 + 문화체험",location:"경복궁(종로)",type:"행사"},
  {day:"626",time:"15:30",group:"미디어",program:"경복궁 → 롯데몰 이동",location:"롯데몰 김포점",type:"이동"},
  {day:"626",time:"16:00",group:"미디어",program:"롯데몰 도착",location:"롯데몰 김포점",type:"행사"},
  // ── 6/26 고객/딜러 ─────────────────────────────────────────────────────────
  {day:"626",time:"08:00",group:"고객/딜러",program:"호텔 출발",location:"신라스테이 서초",type:"이동"},
  {day:"626",time:"08:00",group:"고객/딜러",program:"호텔 → 기아 본사 이동",location:"기아 본사",type:"이동"},
  {day:"626",time:"08:30",group:"고객/딜러",program:"비즈니스 미팅",location:"본사 2층 C존",type:"미팅"},
  {day:"626",time:"10:00",group:"고객/딜러",program:"본사 → 성수 이동",location:"언플러그드 그라운드",type:"이동"},
  {day:"626",time:"10:50",group:"고객/딜러",program:"EV 전시 관람",location:"언플러그드 그라운드",type:"견학"},
  {day:"626",time:"11:50",group:"고객/딜러",program:"점심 식사",location:"미정",type:"식사"},
  {day:"626",time:"13:00",group:"고객/딜러",program:"성수 → 경복궁 이동",location:"경복궁",type:"이동"},
  {day:"626",time:"13:30",group:"고객/딜러",program:"경복궁",location:"경복궁(종로)",type:"행사"},
  {day:"626",time:"15:00",group:"고객/딜러",program:"경복궁 → 강서점 이동",location:"강서 플래그십스토어",type:"이동"},
  {day:"626",time:"15:30",group:"고객/딜러",program:"판매점 견학",location:"강서 플래그십스토어",type:"견학"},
  {day:"626",time:"16:00",group:"고객/딜러",program:"강서점 → 롯데몰 이동",location:"롯데몰 김포점",type:"이동"},
  {day:"626",time:"16:20",group:"고객/딜러",program:"롯데몰 도착",location:"롯데몰 김포점",type:"행사"},
];
