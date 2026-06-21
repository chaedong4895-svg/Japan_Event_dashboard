export type Group = {
  id: string;
  name: string;
  nameEn: string;
  dates: string;
  type: "employee_trip" | "media" | "dealer";
  status: "준비 중" | "진행 중" | "완료" | "준비 전";
  progress: number;
  color: string;
  pm: string;
  totalTasks: number;
  completedTasks: number;
  urgentIssues: number;
};

export type ScheduleItem = {
  id: string;
  groupId: string;
  date: string;
  time: string;
  event: string;
  location: string;
  staff: string;
  status: "준비 전" | "준비 완료" | "진행 중" | "완료";
  notes?: string;
};

export type Task = {
  id: string;
  groupId: string;
  program: string;
  task: string;
  assignee: string;
  collaborator?: string;
  deadline?: string;
  status: "미착수" | "진행 중" | "확인 필요" | "완료" | "보류" | "취소";
  priority: "긴급" | "높음" | "보통" | "낮음";
  category: string;
  notes?: string;
};

export type Contact = {
  id: string;
  eventGroup: string;
  company: string;
  role: string;
  standardRole: string;
  title: string;
  name: string;
  phone: string;
  messenger?: string;
  emergencyPriority?: string;
  backupContact?: string;
  keywords: string;
  notes?: string;
};

export type Vehicle = {
  id: string;
  type: string;
  number: string;
  capacity: number;
  group: string;
  driver: string;
  driverPhone?: string;
  rentalPeriod?: string;
  assignedPassengers: string[];
};

export type Issue = {
  id: string;
  title: string;
  groupId: string;
  createdAt: string;
  description: string;
  severity: "높음" | "중간" | "낮음";
  assignee: string;
  action?: string;
  status: "신규" | "조치 중" | "확인 대기" | "해결 완료" | "보류";
  dueDate?: string;
  notes?: string;
};

export type ChatbotRule = {
  situation: string;
  keywords: string[];
  firstContact: string;
  secondContact: string;
  thirdContact: string;
  immediateAction: string;
  requiredInfo: string;
};

// ─── GROUPS ───────────────────────────────────────────────────────────────────
export const groups: Group[] = [
  {
    id: "directcars",
    name: "다이렉트카즈 사원여행",
    nameEn: "DirectCars Employee Trip",
    dates: "6/22(월) ~ 6/24(수)",
    type: "employee_trip",
    status: "진행 중",
    progress: 80,
    color: "blue",
    pm: "채동",
    totalTasks: 12,
    completedTasks: 9,
    urgentIssues: 0,
  },
  {
    id: "media",
    name: "미디어 초청행사",
    nameEn: "Media Invitation",
    dates: "6/24(수) ~ 6/26(금)",
    type: "media",
    status: "준비 중",
    progress: 65,
    color: "purple",
    pm: "조희주",
    totalTasks: 18,
    completedTasks: 12,
    urgentIssues: 1,
  },
  {
    id: "dealer",
    name: "고객/딜러 초청행사",
    nameEn: "Customer/Dealer Visit",
    dates: "6/24(수) ~ 6/26(금)",
    type: "dealer",
    status: "준비 중",
    progress: 70,
    color: "green",
    pm: "장지욱",
    totalTasks: 20,
    completedTasks: 14,
    urgentIssues: 2,
  },
];

// ─── SCHEDULE ─────────────────────────────────────────────────────────────────
export const scheduleItems: ScheduleItem[] = [
  // 다이렉트카즈 Day 1
  { id: "s001", groupId: "directcars", date: "6/22(월)", time: "12:00", event: "픽업버스 미팅", location: "김포국제공항", staff: "채동", status: "완료" },
  { id: "s002", groupId: "directcars", date: "6/22(월)", time: "12:30", event: "입국", location: "김포국제공항", staff: "채동", status: "완료" },
  { id: "s003", groupId: "directcars", date: "6/22(월)", time: "12:30~13:00", event: "김포공항 → 동대문 호텔 이동", location: "이동", staff: "채동", status: "완료" },
  // 다이렉트카즈 Day 2
  { id: "s004", groupId: "directcars", date: "6/23(화)", time: "08:00", event: "기아버스 미팅", location: "기아 본사", staff: "채동", status: "완료" },
  { id: "s005", groupId: "directcars", date: "6/23(화)", time: "08:40~09:00", event: "버스 탑승", location: "동대문 호텔(트레블로지)", staff: "채동", status: "완료" },
  { id: "s006", groupId: "directcars", date: "6/23(화)", time: "10:30~11:00", event: "PXC 견학", location: "PXC", staff: "채동", status: "완료" },
  { id: "s007", groupId: "directcars", date: "6/23(화)", time: "11:40~12:20", event: "점심식사", location: "양평해장국 화성우정점", staff: "채동", status: "완료" },
  { id: "s008", groupId: "directcars", date: "6/23(화)", time: "12:30~13:30", event: "화성오토랜드 EVO EAST 견학", location: "화성오토랜드 EVO EAST", staff: "채동, 황제(일)", status: "완료" },
  // 다이렉트카즈 Day 3
  { id: "s009", groupId: "directcars", date: "6/24(수)", time: "09:50", event: "픽업버스 미팅", location: "동대문 호텔(트레블로지)", staff: "채동", status: "준비 완료" },
  { id: "s010", groupId: "directcars", date: "6/24(수)", time: "10:00~11:00", event: "동대문 호텔 → 김포공항 이동", location: "이동", staff: "채동", status: "준비 완료" },

  // 미디어 Day 1
  { id: "s011", groupId: "media", date: "6/24(수)", time: "12:00", event: "입국", location: "김포국제공항", staff: "조희주, 박태은(일)", status: "준비 완료" },
  { id: "s012", groupId: "media", date: "6/24(수)", time: "13:00~14:00", event: "점심식사", location: "능이향 용인양지본점", staff: "조희주, 박태은(일)", status: "준비 완료" },
  { id: "s013", groupId: "media", date: "6/24(수)", time: "14:30~15:10", event: "비전스퀘어 도슨트 투어", location: "비전스퀘어", staff: "조희주, 박태은(일)", status: "준비 완료" },
  { id: "s014", groupId: "media", date: "6/24(수)", time: "16:30~17:20", event: "컨퍼런스", location: "본사 3층", staff: "조희주, 박태은(일)", status: "준비 완료" },
  { id: "s015", groupId: "media", date: "6/24(수)", time: "17:20~17:50", event: "본사 투어", location: "본사 로비", staff: "조희주, 박태은(일)", status: "준비 완료" },
  { id: "s016", groupId: "media", date: "6/24(수)", time: "19:00~20:30", event: "캐주얼 디너", location: "한강 유람선(여의도)", staff: "곽승호, 조희주, 박태은(일)", status: "준비 완료", notes: "알레르기 유발 음식 표기 POP, 와인 5병, 맥주 24캔 준비" },
  { id: "s017", groupId: "media", date: "6/24(수)", time: "21:20", event: "숙소 체크인", location: "신라 스테이 서초", staff: "조희주, 박태은(일)", status: "준비 완료" },
  // 미디어 Day 2
  { id: "s018", groupId: "media", date: "6/25(목)", time: "07:00", event: "호텔 출발", location: "신라스테이 서초", staff: "조희주, 박태은(일)", status: "준비 완료" },
  { id: "s019", groupId: "media", date: "6/25(목)", time: "08:30~09:30", event: "EVO Plant 도슨트 투어", location: "Autoland 화성", staff: "조희주, 박태은(일)", status: "준비 완료" },
  { id: "s020", groupId: "media", date: "6/25(목)", time: "10:00~11:30", event: "PXC 투어, PV5 시승", location: "PXC", staff: "오은석, 조희주, 박태은(일)", status: "준비 완료" },
  { id: "s021", groupId: "media", date: "6/25(목)", time: "13:30~14:10", event: "고속주행로 시승", location: "연구소 주행시험장", staff: "조희주, 박태은(일)", status: "준비 완료" },
  { id: "s022", groupId: "media", date: "6/25(목)", time: "14:30~15:10", event: "열에너지시험동", location: "연구소 열에너지시험동", staff: "조희주, 박태은(일)", status: "준비 완료" },
  { id: "s023", groupId: "media", date: "6/25(목)", time: "18:00~20:00", event: "만찬", location: "백마김씨네", staff: "곽승호, 오은석, 이창욱, 조희주, 박태은(일)", status: "준비 완료" },
  { id: "s024", groupId: "media", date: "6/25(목)", time: "20:30", event: "숙소 체크인", location: "신라스테이 서초", staff: "-", status: "준비 완료" },
  // 미디어 Day 3
  { id: "s025", groupId: "media", date: "6/26(금)", time: "09:30", event: "호텔 출발", location: "신라스테이 서초", staff: "조희주, 박태은(일)", status: "준비 완료" },
  { id: "s026", groupId: "media", date: "6/26(금)", time: "10:00~10:40", event: "EV 전시 관람", location: "언플러그드 그라운드", staff: "조희주, 박태은(일)", status: "준비 완료" },
  { id: "s027", groupId: "media", date: "6/26(금)", time: "11:00~11:50", event: "점심식사", location: "소선재", staff: "조희주, 박태은(일)", status: "준비 완료" },
  { id: "s028", groupId: "media", date: "6/26(금)", time: "13:00~15:30", event: "경복궁 + 문화체험", location: "종로", staff: "조희주, 박태은(일)", status: "준비 완료" },
  { id: "s029", groupId: "media", date: "6/26(금)", time: "16:00~", event: "롯데몰 쇼핑", location: "롯데몰 김포점", staff: "조희주, 박태은(일)", status: "준비 완료" },

  // 고객/딜러 Day 1
  { id: "s030", groupId: "dealer", date: "6/24(수)", time: "09:35", event: "입국 (Shin Ishihara)", location: "인천공항", staff: "이송현, 이현(일)", status: "준비 완료", notes: "간사이→인천 07:40~09:35" },
  { id: "s031", groupId: "dealer", date: "6/24(수)", time: "10:30", event: "입국 (Kimihide Niwano)", location: "인천공항", staff: "이송현, 이현(일)", status: "준비 완료", notes: "후쿠오카→인천 09:00~10:30" },
  { id: "s032", groupId: "dealer", date: "6/24(수)", time: "12:00", event: "입국 (김포)", location: "김포국제공항", staff: "장지욱, 김혜진(일)", status: "준비 완료" },
  { id: "s033", groupId: "dealer", date: "6/24(수)", time: "12:30~13:20", event: "점심식사", location: "경복궁삼계탕 마곡점", staff: "장지욱, 김혜진(일)", status: "준비 완료" },
  { id: "s034", groupId: "dealer", date: "6/24(수)", time: "14:00~14:40", event: "기아360", location: "기아360", staff: "장지욱, 김혜진(일)", status: "준비 완료" },
  { id: "s035", groupId: "dealer", date: "6/24(수)", time: "15:30~16:10", event: "컨퍼런스", location: "본사 3층", staff: "장지욱, 김혜진(일)", status: "준비 완료" },
  { id: "s036", groupId: "dealer", date: "6/24(수)", time: "16:10~17:20", event: "본사 투어", location: "본사 로비", staff: "장지욱, 김혜진(일)", status: "준비 완료" },
  { id: "s037", groupId: "dealer", date: "6/24(수)", time: "17:50~19:30", event: "만찬", location: "갈비사랑", staff: "장지욱, 김혜진(일), 이현(일)", status: "준비 완료" },
  { id: "s038", groupId: "dealer", date: "6/24(수)", time: "20:00", event: "숙소 체크인", location: "신라스테이 서초", staff: "장지욱, 김혜진(일)", status: "준비 완료" },
  // 고객/딜러 Day 2
  { id: "s039", groupId: "dealer", date: "6/25(목)", time: "08:00", event: "호텔 출발", location: "신라스테이 서초", staff: "장지욱, 김혜진(일), 이현(일)", status: "준비 완료" },
  { id: "s040", groupId: "dealer", date: "6/25(목)", time: "09:30~10:30", event: "EVO Plant 도슨트 투어", location: "Autoland 화성", staff: "장지욱, 김혜진(일), 이현(일)", status: "준비 완료" },
  { id: "s041", groupId: "dealer", date: "6/25(목)", time: "11:00~12:30", event: "PXC 투어, PV5 시승", location: "PXC", staff: "장지욱, 김혜진(일), 이현(일)", status: "준비 완료" },
  { id: "s042", groupId: "dealer", date: "6/25(목)", time: "13:00~13:50", event: "점심식사", location: "롤링힐스", staff: "장지욱, 김혜진(일), 이현(일)", status: "준비 완료" },
  { id: "s043", groupId: "dealer", date: "6/25(목)", time: "14:30~15:10", event: "열에너지시험 관람", location: "연구소 열에너지시험동", staff: "장지욱, 김혜진(일), 이현(일)", status: "준비 완료" },
  { id: "s044", groupId: "dealer", date: "6/25(목)", time: "15:15~15:45", event: "풍동 관람", location: "연구소 공력개발동", staff: "장지욱, 김혜진(일), 이현(일)", status: "준비 완료" },
  { id: "s045", groupId: "dealer", date: "6/25(목)", time: "18:00~19:30", event: "캐주얼 디너", location: "교촌필방", staff: "장지욱, 김혜진(일), 이현(일)", status: "준비 완료" },
  { id: "s046", groupId: "dealer", date: "6/25(목)", time: "20:00", event: "호텔 도착", location: "신라스테이 서초", staff: "-", status: "준비 완료" },
  // 고객/딜러 Day 3
  { id: "s047", groupId: "dealer", date: "6/26(금)", time: "08:00", event: "호텔 출발", location: "신라스테이 서초", staff: "장지욱, 김혜진(일), 이현(일)", status: "준비 완료" },
  { id: "s048", groupId: "dealer", date: "6/26(금)", time: "08:30~10:00", event: "비즈니스 미팅", location: "본사 2층 C존", staff: "장지욱, 김혜진(일), 곽승호", status: "준비 완료" },
  { id: "s049", groupId: "dealer", date: "6/26(금)", time: "10:50~11:30", event: "EV 전시 관람", location: "언플러그드 그라운드", staff: "장지욱, 김혜진(일), 이현(일)", status: "준비 완료" },
  { id: "s050", groupId: "dealer", date: "6/26(금)", time: "11:50~12:40", event: "점심식사", location: "게방식당", staff: "장지욱, 김혜진(일), 이현(일)", status: "준비 완료" },
  { id: "s051", groupId: "dealer", date: "6/26(금)", time: "13:30~15:00", event: "경복궁", location: "종로", staff: "장지욱, 김혜진(일), 이현(일)", status: "준비 완료" },
  { id: "s052", groupId: "dealer", date: "6/26(금)", time: "15:30~16:00", event: "판매점 견학", location: "강서 플래그십스토어", staff: "장지욱, 김혜진(일), 이현(일)", status: "준비 완료" },
  { id: "s053", groupId: "dealer", date: "6/26(금)", time: "16:20", event: "롯데몰 도착", location: "롯데몰 김포점", staff: "장지욱, 김혜진(일), 이현(일)", status: "준비 완료" },
];

// ─── TASKS ────────────────────────────────────────────────────────────────────
export const tasks: Task[] = [
  // 다이렉트카즈
  { id: "t001", groupId: "directcars", program: "[1일차] 공항 픽업", task: "픽업버스 사전 확인 및 기사 연락처 수령", assignee: "채동", status: "완료", priority: "높음", category: "차량", deadline: "6/21" },
  { id: "t002", groupId: "directcars", program: "[1일차] 공항 픽업", task: "피켓 제작 (다이렉트카즈 이름 표기)", assignee: "채동", status: "완료", priority: "보통", category: "의전", deadline: "6/21" },
  { id: "t003", groupId: "directcars", program: "[2일차] 본사 투어", task: "차량(버스/대행사) 출입 협조 (서관 앞 주차)", assignee: "황제", status: "완료", priority: "높음", category: "차량", deadline: "6/22" },
  { id: "t004", groupId: "directcars", program: "[2일차] 본사 투어", task: "본사 투어 스크립트 입수", assignee: "채동", status: "완료", priority: "보통", category: "발표자료", deadline: "6/22" },
  { id: "t005", groupId: "directcars", program: "[2일차] 본사 투어", task: "본사 투어 동선 체크", assignee: "채동", status: "완료", priority: "보통", category: "일정", deadline: "6/22" },
  { id: "t006", groupId: "directcars", program: "[2일차] 화성공장", task: "화성공장 출입 보안 승인 확인", assignee: "황제", status: "완료", priority: "긴급", category: "보안", deadline: "6/20" },
  { id: "t007", groupId: "directcars", program: "[2일차] 화성공장", task: "방문자 명단 보안팀 제출", assignee: "황제", status: "완료", priority: "긴급", category: "보안", deadline: "6/20" },
  { id: "t008", groupId: "directcars", program: "[2일차] PXC", task: "PXC 투어 사전 예약 및 담당자 확인", assignee: "채동", status: "완료", priority: "높음", category: "공장견학", deadline: "6/21" },
  { id: "t009", groupId: "directcars", program: "[3일차] 출국", task: "귀국 버스 예약 확인", assignee: "채동", status: "완료", priority: "높음", category: "차량", deadline: "6/23" },
  { id: "t010", groupId: "directcars", program: "[3일차] 출국", task: "귀국 전 기념품 준비", assignee: "채동", status: "완료", priority: "보통", category: "의전", deadline: "6/23" },
  { id: "t011", groupId: "directcars", program: "전체", task: "식사 알레르기 사전 확인", assignee: "채동", status: "완료", priority: "높음", category: "식사", deadline: "6/20" },
  { id: "t012", groupId: "directcars", program: "전체", task: "행사 후 참석자 피드백 수집", assignee: "채동", status: "진행 중", priority: "보통", category: "기타", deadline: "6/25" },

  // 미디어
  { id: "t013", groupId: "media", program: "[1일차] 공항 픽업", task: "김포 픽업 버스 사전 배차 확인", assignee: "오은석", status: "완료", priority: "높음", category: "차량", deadline: "6/23" },
  { id: "t014", groupId: "media", program: "[1일차] 디너", task: "한강 유람선 케이터링 최종 확인", assignee: "곽승호", status: "완료", priority: "긴급", category: "식사", deadline: "6/23" },
  { id: "t015", groupId: "media", program: "[1일차] 디너", task: "알레르기 유발 음식 POP 제작", assignee: "곽승호", status: "완료", priority: "높음", category: "식사", deadline: "6/23" },
  { id: "t016", groupId: "media", program: "[1일차] 디너", task: "와인(5병), 맥주(24캔), 플라스틱 와인잔, 아이스박스 준비", assignee: "곽승호", status: "완료", priority: "높음", category: "식사", deadline: "6/23" },
  { id: "t017", groupId: "media", program: "[1일차] 컨퍼런스", task: "컨퍼런스룸 배너/현수막 세팅", assignee: "곽승호, 박성환", status: "완료", priority: "높음", category: "회의", deadline: "6/24" },
  { id: "t018", groupId: "media", program: "[2일차] PXC", task: "PV5 차량 스팀세차 진행", assignee: "박지현, 이송현", status: "완료", priority: "긴급", category: "시승차", deadline: "6/24" },
  { id: "t019", groupId: "media", program: "[2일차] PXC", task: "시승 안전 브리핑 자료 준비", assignee: "박지현", status: "진행 중", priority: "긴급", category: "시승차", deadline: "6/24" },
  { id: "t020", groupId: "media", program: "[2일차] 만찬", task: "백마김씨네 배너, 현수막, 네임텐트, 기프트 준비", assignee: "오은석, 이창욱", status: "진행 중", priority: "높음", category: "식사", deadline: "6/24" },
  { id: "t021", groupId: "media", program: "[2일차] 만찬", task: "조기 출국자(KOJI OZAWA) 공항 이동 차량 배차", assignee: "곽승호", status: "완료", priority: "긴급", category: "차량", deadline: "6/24" },
  { id: "t022", groupId: "media", program: "[3일차]", task: "조기 출국자(Kazuo Shimizu) 공항 이동 차량 배차", assignee: "조희주", status: "진행 중", priority: "긴급", category: "차량", deadline: "6/25" },
  { id: "t023", groupId: "media", program: "[전체]", task: "비표 및 생수 준비 (버스 내 배치)", assignee: "오은석", status: "완료", priority: "보통", category: "의전", deadline: "6/23" },
  { id: "t024", groupId: "media", program: "[전체]", task: "미디어 참석자 최종 명단 확인 (18명)", assignee: "조희주", status: "완료", priority: "높음", category: "일정", deadline: "6/23" },
  { id: "t025", groupId: "media", program: "[2일차] EVO Plant", task: "수신기(이어폰 가이드) 수량 확인", assignee: "오은석", status: "확인 필요", priority: "높음", category: "공장견학", deadline: "6/24" },
  { id: "t026", groupId: "media", program: "[전체]", task: "통역 인원(박태은) 사전 브리핑 자료 전달", assignee: "조희주", status: "완료", priority: "높음", category: "통역", deadline: "6/23" },
  { id: "t027", groupId: "media", program: "[1일차]", task: "비전스퀘어 도슨트 예약 확인", assignee: "조희주", status: "완료", priority: "높음", category: "공장견학", deadline: "6/23" },
  { id: "t028", groupId: "media", program: "[전체]", task: "사진 기록 담당자 지정", assignee: "조희주", status: "확인 필요", priority: "보통", category: "기타", deadline: "6/23" },
  { id: "t029", groupId: "media", program: "[전체]", task: "버스 내 구급함, 티슈, 물티슈, 쓰레기봉투 배치", assignee: "오은석", status: "완료", priority: "보통", category: "차량", deadline: "6/23" },
  { id: "t030", groupId: "media", program: "[전체]", task: "행사 후 미디어 참석자 피드백 및 취재물 수집", assignee: "조희주", status: "미착수", priority: "보통", category: "기타", deadline: "6/27" },

  // 고객/딜러
  { id: "t031", groupId: "dealer", program: "[1일차] 인천 조기 입국", task: "Shin Ishihara 공항 픽업 (일본어 가능 택시 또는 이승현/이현)", assignee: "이송현, 이현(일)", status: "완료", priority: "긴급", category: "차량", deadline: "6/24" },
  { id: "t032", groupId: "dealer", program: "[1일차] 인천 조기 입국", task: "Kimihide Niwano 공항 픽업", assignee: "이송현, 이현(일)", status: "완료", priority: "긴급", category: "차량", deadline: "6/24" },
  { id: "t033", groupId: "dealer", program: "[1일차] 컨퍼런스", task: "본사 배너, 현수막, 피켓, 생수 세팅", assignee: "박지현, 이승현, 이현(일)", status: "완료", priority: "높음", category: "회의", deadline: "6/24" },
  { id: "t034", groupId: "dealer", program: "[1일차] 만찬", task: "갈비사랑 배너, 현수막, 네임텐트, 티켓, 마이크, 선물 준비", assignee: "오은석, 기아, 박지현", status: "완료", priority: "높음", category: "식사", deadline: "6/24" },
  { id: "t035", groupId: "dealer", program: "[2일차] PXC", task: "고객/딜러 2층 이동 후 차단봉 설치", assignee: "장지욱", status: "완료", priority: "높음", category: "공장견학", deadline: "6/25" },
  { id: "t036", groupId: "dealer", program: "[2일차] 점심", task: "롤링힐스 예약 최종 확인 (식사 인원, 좌석)", assignee: "박지현", status: "완료", priority: "높음", category: "식사", deadline: "6/24" },
  { id: "t037", groupId: "dealer", program: "[2일차] 조기 출국", task: "Hideo Hatada 김포 이동 차량 배차 (15:45 출발)", assignee: "이승현", status: "완료", priority: "긴급", category: "차량", deadline: "6/25" },
  { id: "t038", groupId: "dealer", program: "[2일차] 디너", task: "교촌필방 배너, 주차 위치 세팅 및 체크", assignee: "이승현, 박지현", status: "완료", priority: "높음", category: "식사", deadline: "6/25" },
  { id: "t039", groupId: "dealer", program: "[3일차] 비즈니스 미팅", task: "본사 2층 C존 배너, 현수막, 피켓 세팅", assignee: "곽승호, 박지현", status: "진행 중", priority: "높음", category: "회의", deadline: "6/25" },
  { id: "t040", groupId: "dealer", program: "[3일차] 비즈니스 미팅", task: "탑승자 리스트 준비 (미팅 좌석 배치)", assignee: "곽승호, 박지현", status: "진행 중", priority: "긴급", category: "회의", deadline: "6/25" },
  { id: "t041", groupId: "dealer", program: "[3일차] 조기 출국", task: "Koken Sonan, Masato Taira, Chikako Iyoshi 인천 이동 차량 배차 (오키나와행)", assignee: "박지현", status: "진행 중", priority: "긴급", category: "차량", deadline: "6/25" },
  { id: "t042", groupId: "dealer", program: "[3일차] 점심", task: "게방식당 기본 세팅", assignee: "곽승호, 박지현", status: "미착수", priority: "보통", category: "식사", deadline: "6/25" },
  { id: "t043", groupId: "dealer", program: "[3일차] 경복궁", task: "경복궁 입장 및 문화체험 예약 확인", assignee: "곽승호, 박지현", status: "확인 필요", priority: "높음", category: "일정", deadline: "6/25" },
  { id: "t044", groupId: "dealer", program: "[전체]", task: "참석자별 보안 출입 명단 최종 제출", assignee: "황제", status: "완료", priority: "긴급", category: "보안", deadline: "6/23" },
  { id: "t045", groupId: "dealer", program: "[전체]", task: "버스 내 생수, 구급함, 티슈, 물티슈, 쓰레기봉투 배치", assignee: "장지욱", status: "완료", priority: "보통", category: "차량", deadline: "6/23" },
  { id: "t046", groupId: "dealer", program: "[전체]", task: "통역 인원(김혜진, 이현) 사전 브리핑 자료 전달", assignee: "장지욱", status: "완료", priority: "높음", category: "통역", deadline: "6/23" },
  { id: "t047", groupId: "dealer", program: "[전체]", task: "딜러사별 고객 대표 연락처 수령", assignee: "황제", status: "확인 필요", priority: "긴급", category: "고객 요청사항", deadline: "6/22" },
  { id: "t048", groupId: "dealer", program: "[전체]", task: "행사 결과 및 고객 요청사항 정리", assignee: "장지욱", status: "미착수", priority: "보통", category: "기타", deadline: "6/27" },
  { id: "t049", groupId: "dealer", program: "[전체]", task: "강서 플래그십스토어 방문 사전 협조 확인", assignee: "장지욱", status: "완료", priority: "높음", category: "일정", deadline: "6/24" },
  { id: "t050", groupId: "dealer", program: "[전체]", task: "언플러그드 그라운드 EV전시 예약 확인", assignee: "장지욱", status: "완료", priority: "높음", category: "일정", deadline: "6/24" },
];

// ─── CONTACTS ─────────────────────────────────────────────────────────────────
export const contacts: Contact[] = [
  { id: "C001", eventGroup: "미디어/딜러", company: "이든엔엘리스", role: "행사 총괄 및 관리", standardRole: "대행사_행사총괄", title: "실장", name: "곽승호", phone: "", keywords: "총괄, 행사 총괄, 곽승호, 이든앤엘리스", notes: "전체 행사 총괄 책임자" },
  { id: "C002", eventGroup: "미디어/딜러", company: "기아", role: "행사 총괄 및 관리", standardRole: "기아_행사총괄", title: "책임", name: "황제", phone: "", keywords: "기아 총괄, 황제, 기아책임", notes: "기아 측 행사 총괄" },
  { id: "C003", eventGroup: "미디어/딜러", company: "기아", role: "행사 관리", standardRole: "기아_행사관리", title: "팀장", name: "김기순", phone: "", keywords: "김기순, 기아팀장" },
  { id: "C004", eventGroup: "미디어/딜러", company: "이든엔엘리스", role: "미디어 담당", standardRole: "대행사_미디어담당", title: "", name: "조희주", phone: "", keywords: "조희주, 미디어담당", notes: "미디어 그룹 PM" },
  { id: "C005", eventGroup: "미디어/딜러", company: "이든엔엘리스", role: "미디어 담당(일어)", standardRole: "대행사_통역(일)", title: "", name: "박태은(일)", phone: "", keywords: "박태은, 통역, 일어", notes: "미디어 일본어 통역" },
  { id: "C006", eventGroup: "미디어/딜러", company: "이든엔엘리스", role: "고객/딜러 담당", standardRole: "대행사_딜러담당", title: "", name: "장지욱", phone: "", keywords: "장지욱, 딜러담당", notes: "고객/딜러 그룹 PM" },
  { id: "C007", eventGroup: "미디어/딜러", company: "이든엔엘리스", role: "고객/딜러 담당(일어)", standardRole: "대행사_통역(일)", title: "", name: "김혜진(일)", phone: "", keywords: "김혜진, 통역, 일어", notes: "딜러 일본어 통역" },
  { id: "C008", eventGroup: "미디어/딜러", company: "이든엔엘리스", role: "이동담당 (버스기사)", standardRole: "이동_버스담당", title: "", name: "박순관", phone: "", keywords: "박순관, 버스기사, 76자3787", notes: "미디어 버스 76자3787" },
  { id: "C009", eventGroup: "미디어/딜러", company: "이든엔엘리스", role: "이동담당 (버스기사)", standardRole: "이동_버스담당", title: "", name: "최헌", phone: "", keywords: "최헌, 버스기사, 78아8255", notes: "딜러 버스 78아8255" },
  { id: "C010", eventGroup: "미디어/딜러", company: "이든엔엘리스", role: "현장 운영", standardRole: "현장_행사운영", title: "", name: "오은석", phone: "", keywords: "오은석, 현장운영, 카니발", notes: "카니발 224하4093 운전" },
  { id: "C011", eventGroup: "미디어/딜러", company: "이든엔엘리스", role: "현장 운영", standardRole: "현장_행사운영", title: "", name: "이창욱", phone: "", keywords: "이창욱, 현장운영" },
  { id: "C012", eventGroup: "미디어/딜러", company: "이든엔엘리스", role: "식사 및 세팅 담당", standardRole: "식사_담당", title: "", name: "박지현", phone: "", keywords: "박지현, 식사, 세팅", notes: "식사 예약 및 세팅 전반" },
  { id: "C013", eventGroup: "미디어/딜러", company: "이든엔엘리스", role: "인천공항 픽업", standardRole: "이동_공항픽업", title: "", name: "이송현", phone: "", keywords: "이송현, 인천공항, 픽업" },
  { id: "C014", eventGroup: "미디어/딜러", company: "이든엔엘리스", role: "인천공항 픽업(일어)", standardRole: "이동_공항픽업", title: "", name: "이현(일)", phone: "", keywords: "이현, 통역, 인천공항", notes: "일본어 통역 겸 픽업" },
  { id: "C015", eventGroup: "미디어/딜러", company: "이든엔엘리스", role: "본사/행사 세팅", standardRole: "현장_행사운영", title: "", name: "박성환", phone: "", keywords: "박성환, 본사세팅" },
  { id: "C016", eventGroup: "미디어/딜러", company: "기아", role: "이동 담당(딜러 조기출국)", standardRole: "이동_공항픽업", title: "", name: "이승현", phone: "", keywords: "이승현, 기아, 조기출국, 딜러" },
  { id: "C017", eventGroup: "다이렉트카즈", company: "기아", role: "다이렉트카즈 담당", standardRole: "기아_그룹PM", title: "책임", name: "채동", phone: "", keywords: "채동, 다이렉트카즈, 사원여행" },
];

// ─── VEHICLES ─────────────────────────────────────────────────────────────────
export const vehicles: Vehicle[] = [
  {
    id: "v001", type: "버스", number: "76자3787", capacity: 23, group: "미디어",
    driver: "박순관", driverPhone: "",
    assignedPassengers: ["JCOTY 미디어 팀 18명", "S Project TFT", "이든앤엘리스"],
  },
  {
    id: "v002", type: "버스", number: "78아8255", capacity: 26, group: "고객/딜러",
    driver: "최헌", driverPhone: "",
    assignedPassengers: ["딜러 E-bo", "딜러 LAC", "딜러 다이렉트카즈", "S Project TFT", "이든앤엘리스"],
  },
  {
    id: "v003", type: "카니발", number: "224하4093", capacity: 4, group: "대행사 지원",
    driver: "오은석", driverPhone: "",
    assignedPassengers: ["이든앤앨리스마케팅"],
  },
  {
    id: "v004", type: "RHD 패신저 (시승차)", number: "-", capacity: 5, group: "미디어/딜러",
    driver: "김철숭 책임", driverPhone: "010-8625-5199",
    rentalPeriod: "6/24 15:00 ~ 6/26 11:00",
    assignedPassengers: ["전자네트워크시험팀 보유"],
  },
  {
    id: "v005", type: "RHD 카고 (시승차)", number: "-", capacity: 5, group: "미디어/딜러",
    driver: "김민수 책임", driverPhone: "010-7497-1569",
    rentalPeriod: "6/24 15:00 ~ 6/25 14:00",
    assignedPassengers: ["화성 생산관리부 보유"],
  },
  {
    id: "v006", type: "LHD 오픈베드 (시승차)", number: "-", capacity: 5, group: "미디어/딜러",
    driver: "", driverPhone: "",
    rentalPeriod: "6/24 18:00 ~ 6/26 08:00",
    assignedPassengers: ["PBV사업개발팀 보유"],
  },
];

// ─── ISSUES ───────────────────────────────────────────────────────────────────
export const issues: Issue[] = [
  {
    id: "i001", title: "딜러사별 고객 대표 연락처 미수령", groupId: "dealer",
    createdAt: "2026-06-21", description: "딜러사별 고객 측 대표 연락처가 아직 수령되지 않아, 고객 불참/추가/지연 발생 시 직접 확인 불가",
    severity: "높음", assignee: "황제", action: "각 딜러사 담당자에게 즉시 연락하여 고객 대표 연락처 수령",
    status: "조치 중", dueDate: "6/22",
  },
  {
    id: "i002", title: "비즈니스 미팅 탑승자 리스트 미완성", groupId: "dealer",
    createdAt: "2026-06-21", description: "6/26 비즈니스 미팅 탑승자 리스트가 아직 확정되지 않아 좌석 배치 및 피켓 준비 불가",
    severity: "높음", assignee: "곽승호, 박지현", action: "6/25 오전까지 탑승자 명단 확정 및 피켓/좌석표 준비",
    status: "조치 중", dueDate: "6/25",
  },
  {
    id: "i003", title: "미디어 시승 안전 브리핑 자료 미완성", groupId: "media",
    createdAt: "2026-06-21", description: "PV5 시승을 위한 안전 브리핑 자료가 아직 완성되지 않음",
    severity: "높음", assignee: "박지현", action: "6/24 오전까지 브리핑 자료 완성 및 통역자에게 전달",
    status: "조치 중", dueDate: "6/24",
  },
  {
    id: "i004", title: "EVO Plant 수신기 수량 미확인", groupId: "media",
    createdAt: "2026-06-21", description: "도슨트 투어 시 사용할 수신기(이어폰 가이드) 수량이 확인되지 않음. 미디어 18명 기준 충분한지 확인 필요",
    severity: "중간", assignee: "오은석", action: "Autoland 화성 담당자에게 수신기 수량 확인",
    status: "신규", dueDate: "6/24",
  },
];

// ─── CHATBOT RULES ────────────────────────────────────────────────────────────
export const chatbotRules: ChatbotRule[] = [
  {
    situation: "항공편 지연",
    keywords: ["비행기 연착", "항공편 지연", "도착 지연", "연착", "지연 착륙"],
    firstContact: "기아_행사총괄 (황제)",
    secondContact: "대행사_행사총괄 (곽승호)",
    thirdContact: "이동_버스담당 (박순관/최헌)",
    immediateAction: "변경 도착 예정시간 확인 후 차량/식사/호텔 일정 영향 점검 및 공유",
    requiredInfo: "항공편명, 변경 도착시간, 탑승 인원, 고객측 대표자",
  },
  {
    situation: "고객 불참",
    keywords: ["고객 불참", "참석 취소", "인원 감소", "불참", "취소"],
    firstContact: "기아_행사총괄 (황제)",
    secondContact: "대행사_행사총괄 (곽승호)",
    thirdContact: "식사_담당 (박지현)",
    immediateAction: "참석자 명단, 식사, 차량 좌석표, 보안명단 즉시 수정",
    requiredInfo: "불참자명, 직책, 최종 참석 인원, 고객측 확인자",
  },
  {
    situation: "고객 추가 참석",
    keywords: ["추가 참석", "인원 증가", "추가됐어", "추가 인원"],
    firstContact: "기아_행사총괄 (황제)",
    secondContact: "현장_행사운영 (오은석/이창욱)",
    thirdContact: "식사_담당 (박지현)",
    immediateAction: "차량 좌석, 식사 인원, 명찰/좌석표, 보안등록 추가",
    requiredInfo: "추가자명, 직책, 식사 여부, 차량 탑승 여부",
  },
  {
    situation: "차량/버스 문제",
    keywords: ["버스 고장", "차량 문제", "기사 연락 안됨", "버스 지연", "차량 지연"],
    firstContact: "이동_버스담당 (박순관/최헌)",
    secondContact: "대행사_행사총괄 (곽승호)",
    thirdContact: "기아_행사총괄 (황제)",
    immediateAction: "대체 차량 즉시 수배, 일정 조정 검토",
    requiredInfo: "차량 번호, 현재 위치, 탑승 인원, 예상 지연 시간",
  },
  {
    situation: "식사/장소 변경",
    keywords: ["식당 변경", "식사 취소", "장소 변경", "식당 문제"],
    firstContact: "식사_담당 (박지현)",
    secondContact: "대행사_행사총괄 (곽승호)",
    thirdContact: "기아_행사총괄 (황제)",
    immediateAction: "대체 식당 즉시 확보, 이동 경로 재확인",
    requiredInfo: "변경 이유, 현재 위치, 인원수, 알레르기 정보",
  },
  {
    situation: "의료/안전 사고",
    keywords: ["다쳤어", "응급", "병원", "사고", "쓰러졌어", "의료"],
    firstContact: "기아_행사총괄 (황제)",
    secondContact: "대행사_행사총괄 (곽승호)",
    thirdContact: "현장_행사운영 (오은석)",
    immediateAction: "즉시 119 신고, 가장 가까운 병원 확인, 보험사 연락",
    requiredInfo: "환자명, 현재 위치, 증상, 의식 여부",
  },
];
