const practiceProblems=[];
function exercise(title,type,prompt,answer,explain){practiceProblems.push({title,type,prompt,answer,explain});}
exercise('문자열 비교 결과','Java 출력',`String a = new String("pay");
String b = "pay";
System.out.println(a == b);
System.out.println(a.equals(b));
두 줄의 출력을 쓰세요.`,`false
true`,'==는 참조를 비교하고 String.equals는 내용을 비교합니다. new로 만든 객체와 리터럴은 같은 참조가 아닙니다.');
exercise('리스트 복사 결과','Java 출력',`List<String> a = new ArrayList<>();
a.add("A");
List<String> b = a;
List<String> c = new ArrayList<>(a);
b.add("B"); c.add("C");
System.out.println(a);
System.out.println(b);
System.out.println(c);`,`[A, B]
[A, B]
[A, C]`,'a와 b는 같은 리스트입니다. c는 B 추가 전 생성한 별도 리스트입니다. 원소 객체의 참조는 복사되므로 얕은 복사입니다.');
exercise('오버라이딩 출력','Java 출력',`class Parent { String name() { return "P"; } }
class Child extends Parent {
  @Override String name() { return "C"; }
}
Parent p = new Child();
System.out.println(p.name());`,`C`,'인스턴스 메서드의 오버라이딩은 실제 객체 타입에 따라 실행됩니다. 2021 후기의 다형성 주제를 이용해 만든 코드이며 기출 코드는 아닙니다.');
exercise('오버로딩 선택','Java 출력',`static String pick(Object x) { return "O"; }
static String pick(String x) { return "S"; }
Object a = "hello";
System.out.println(pick(a));
System.out.println(pick("hello"));`,`O
S`,'오버로딩 선택에는 컴파일 시점의 인자 타입이 사용됩니다. a의 선언 타입은 Object입니다. 실제 객체 기준의 오버라이딩과 구분하세요.');
exercise('합계 코드의 오류 수정','Java 디버깅',`int[] nums = {2, 4, 6};
int sum = 0;
for (int i = 0; i <= nums.length; i++) {
  sum += nums[i];
}
System.out.println(sum);
오류를 고치고 최종 출력을 쓰세요.`,`for (int i = 0; i < nums.length; i++) {
  sum += nums[i];
}
출력: 12`,'유효한 인덱스는 0부터 length-1까지입니다. 원본은 i=3에서 ArrayIndexOutOfBoundsException이 발생합니다.');
exercise('null 입력 처리','Java 디버깅',`static boolean empty(String s) {
  return s.length() == 0 || s == null;
}
empty(null)이 true가 되도록 수정하세요.`,`static boolean empty(String s) {
  return s == null || s.length() == 0;
}`,'왼쪽부터 평가하므로 원본은 null에서 length 호출 중 예외가 납니다. ||의 단락 평가로 null이면 오른쪽을 실행하지 않게 합니다.');
exercise('중복 제거하며 순서 유지','Java 구현',`int[] nums = {3, 1, 3, 2, 1};
처음 등장한 순서대로 중복 없는 List<Integer>를 만드는 코드를 쓰세요.
목표: [3, 1, 2]`,`Set<Integer> seen = new LinkedHashSet<>();
for (int n : nums) seen.add(n);
List<Integer> result = new ArrayList<>(seen);`,'LinkedHashSet은 삽입 순서를 유지합니다. 평균 시간 O(n), 공간 O(k), k는 서로 다른 값의 수입니다. HashSet만 쓰면 순서 보장이 없습니다.');
exercise('문자 빈도 계산','Java 구현',`ASCII 문자열 s = "abacaba"에서 문자별 횟수를 Map으로 계산하세요.
목표: a=4, b=2, c=1 (출력 순서 무관)`,`Map<Character, Integer> counts = new HashMap<>();
for (char c : s.toCharArray()) {
  counts.put(c, counts.getOrDefault(c, 0) + 1);
}`,'평균 O(n) 시간입니다. Java char는 UTF-16 코드 유닛이므로 일반 유니코드 문자 전체를 한 글자로 처리하는 문제와는 다릅니다.');
exercise('올바른 괄호 판별','Java 구현',`입력은 '('와 ')'로만 구성됩니다.
boolean valid(String s)를 작성하세요.
"(())" → true, ")(" → false, "(()" → false, "" → true`,`static boolean valid(String s) {
  int balance = 0;
  for (char c : s.toCharArray()) {
    balance += c == '(' ? 1 : -1;
    if (balance < 0) return false;
  }
  return balance == 0;
}`,'어느 접두 구간에서도 닫는 괄호가 많으면 안 되고 마지막 잔여 열린 괄호 수도 0이어야 합니다. O(n) 시간·O(1) 공간입니다.');
exercise('서로 다른 두 번째 최댓값','Java 구현',`int[] nums = {5, 5, 3, 2};
서로 다른 값 중 두 번째로 큰 값을 구하세요.
서로 다른 값이 두 개 미만이면 null을 반환합니다.
입력 배열은 null이 아닙니다. 음수도 가능합니다.`,`static Integer secondMax(int[] nums) {
  Integer first = null, second = null;
  for (int x : nums) {
    if (first == null || x > first) {
      second = first;
      first = x;
    } else if (x < first && (second == null || x > second)) {
      second = x;
    }
  }
  return second;
}
예제 결과: 3`,'같은 최댓값을 두 번 세지 않습니다. Integer.MIN_VALUE 같은 입력도 가능하므로 임의 숫자를 미발견 값으로 쓰는 대신 null로 구분했습니다.');
exercise('주문 없는 회원도 집계','SQL 작성',`members(id PK, name): (1,'김'), (2,'이')
orders(id PK, member_id, amount, status):
(10,1,1000,'PAID'), (11,1,2000,'CANCELLED'), (12,1,3000,'PAID')
모든 회원의 PAID 주문 수와 합계를 구하세요.
없는 경우 0으로 표시하세요. amount는 NOT NULL입니다.`,`SELECT m.id, m.name, COUNT(o.id) AS cnt,
       COALESCE(SUM(o.amount), 0) AS total
FROM members m
LEFT JOIN orders o
  ON o.member_id = m.id AND o.status = 'PAID'
GROUP BY m.id, m.name;

결과: 1 | 김 | 2 | 4000
      2 | 이 | 0 | 0`,'PAID 조건을 WHERE에 넣으면 주문 없는 회원이 제거됩니다. COUNT(*)는 NULL 확장 행도 세므로 COUNT(o.id)를 사용합니다.');
exercise('회원별 합계 조건','SQL 작성',`orders(member_id, amount, status)
PAID 주문 합계가 10000 이상인 회원 ID와 합계를 구하세요.
합계 내림차순, 동점이면 회원 ID 오름차순으로 정렬하세요.`,`SELECT member_id, SUM(amount) AS total
FROM orders
WHERE status = 'PAID'
GROUP BY member_id
HAVING SUM(amount) >= 10000
ORDER BY total DESC, member_id ASC;`,'WHERE는 집계 전 행 필터이고 HAVING은 집계 후 그룹 필터입니다. 동점 정렬까지 명시해야 결과 순서가 결정됩니다.');
exercise('중복 거래키 찾기','SQL 작성',`transactions(id PK, request_key NOT NULL)
두 번 이상 저장된 request_key와 그 건수를 조회하세요.`,`SELECT request_key, COUNT(*) AS cnt
FROM transactions
GROUP BY request_key
HAVING COUNT(*) >= 2;`,'집계는 이미 생긴 중복을 찾는 방법입니다. 신규 중복 방지에는 요청키의 업무 범위와 고유 제약 등을 별도로 설계해야 합니다.');
exercise('결제 완료 주문이 없는 회원','SQL 작성',`members(id PK), orders(id PK, member_id, status)
PAID 주문이 하나도 없는 회원 ID를 조회하세요.
orders.member_id에는 NULL이 있을 수 있습니다.`,`SELECT m.id
FROM members m
WHERE NOT EXISTS (
  SELECT 1 FROM orders o
  WHERE o.member_id = m.id AND o.status = 'PAID'
);`,'NOT EXISTS로 해당 회원의 결제 완료 주문 존재 여부를 확인합니다. NOT IN 서브쿼리에 NULL이 포함되면 예상과 다르게 행이 제외될 수 있습니다.');
exercise('회원별 최신 주문 한 건','SQL 작성',`MySQL 8.0. orders(id PK, member_id, created_at NOT NULL)
각 회원의 최신 주문 한 건을 조회하세요.
시각이 같으면 id가 큰 주문을 선택하세요.`,`SELECT id, member_id, created_at
FROM (
  SELECT id, member_id, created_at,
         ROW_NUMBER() OVER (
           PARTITION BY member_id
           ORDER BY created_at DESC, id DESC
         ) AS rn
  FROM orders
) t
WHERE rn = 1;`,'ROW_NUMBER로 회원별 순위를 매깁니다. MAX(created_at)만 JOIN하면 같은 시각의 주문이 여러 건 반환될 수 있습니다.');
exercise('JOIN으로 부풀려진 금액 수정','SQL 디버깅',`orders(id PK, amount): (1,10000)
refunds(id PK, order_id, amount): (101,1,1000), (102,1,2000)
SELECT SUM(o.amount), SUM(r.amount)
FROM orders o JOIN refunds r ON r.order_id=o.id;
원본 결과를 쓰고 주문 총액·환불 총액·순액을 올바르게 구하세요.
환불 없는 주문도 포함해야 합니다.`,`원본 결과: 20000, 3000

SELECT COALESCE(SUM(o.amount),0) AS gross,
       COALESCE(SUM(COALESCE(r.refunded,0)),0) AS refunded,
       COALESCE(SUM(o.amount-COALESCE(r.refunded,0)),0) AS net
FROM orders o
LEFT JOIN (
  SELECT order_id, SUM(amount) AS refunded
  FROM refunds GROUP BY order_id
) r ON r.order_id = o.id;
결과: 10000, 3000, 7000`,'환불을 주문별로 먼저 집계해 한 주문이 여러 행으로 늘어나지 않도록 합니다. SUM(DISTINCT o.amount)는 서로 다른 주문의 금액이 같을 때 틀릴 수 있습니다.');
exercise('중복 차감 코드 수정','SQL 빈칸',`wallet(id PK, balance NOT NULL), InnoDB
잔액이 10000인 id=1에서 7000 차감을 두 요청이 시도합니다.
아래 UPDATE를 잔액 부족 시 실패하도록 완성하세요.
UPDATE wallet SET balance = ______ WHERE id = 1 AND ______;
각 요청이 별도 트랜잭션으로 이 문장을 실행해 커밋하면
성공 건수·최종 잔액은?`,`UPDATE wallet
SET balance = balance - 7000
WHERE id = 1 AND balance >= 7000;

성공 1건, 최종 잔액 3000.
영향 행 수 1: 차감 성공, 0: 차감 조건 불충족.
주문·이력 저장도 동일 트랜잭션에서 수행하고 실패 시 롤백.`,'원자적 UPDATE가 조건 검사와 차감을 함께 수행합니다. 단순 SELECT 후 계산값 대입과 구분하세요. 같은 주문의 재전송 방지는 별도 요청키 제어가 필요합니다.');
exercise('데드락 실행 순서 찾기','실행 추적',`InnoDB, 계좌 id 1·2 존재.
T1: BEGIN; UPDATE account SET amount=amount-1 WHERE id=1;
T2: BEGIN; UPDATE account SET amount=amount-1 WHERE id=2;
T1: UPDATE account SET amount=amount+1 WHERE id=2;
T2: UPDATE account SET amount=amount+1 WHERE id=1;
어느 단계에서 서로 기다리나요? 예방하도록 잠금 순서를 고치세요.`,`T1의 두 번째 UPDATE는 T2가 잠근 id=2를 기다립니다.
T2의 두 번째 UPDATE는 T1이 잠근 id=1을 기다립니다.
순환 대기가 형성됩니다.

두 트랜잭션 모두 id=1 → id=2 순서로 잠그도록 통일합니다.
예: 두 대상 행을 각각 오름차순으로 SELECT ... FOR UPDATE 후 처리.`,'일관된 잠금 순서는 데드락 가능성을 낮춥니다. 다른 잠금 관계도 있으므로 완전한 제거를 보장하지 않으며 실패 트랜잭션 재시도도 준비해야 합니다.');
exercise('트랜잭션 적용 코드 수정','Spring 디버깅',`기본 프록시 모드, 외부 트랜잭션 없음. 두 메서드 모두 같은 Bean.
public void place() { this.save(); }
@Transactional
public void save() { mapper.insert(); }
외부에서 place()를 호출합니다.
트랜잭션이 적용되도록 수정안을 하나 작성하세요.`,`@Transactional
public void place() {
  this.save();
}
public void save() { mapper.insert(); }

전제: Spring이 관리하는 Bean의 place를 외부에서 프록시를 통해 호출하며,
트랜잭션 관리가 설정되어 있고 mapper가 해당 트랜잭션에 참여합니다.`,'내부 자기 호출은 프록시를 거치지 않습니다. 외부 진입점에 경계를 두면 내부 save 작업이 시작된 트랜잭션에 참여할 수 있습니다.');
exercise('상품권 중복 지급 조건 수정','로직 디버깅',`초기 status='PENDING'. 완료 Callback이 두 번 동시에 옵니다.
if (SELECT status == 'PENDING') {
  UPDATE wallet SET balance=balance+1000;
  UPDATE reward SET status='DONE';
}
문제점을 쓰고 InnoDB 트랜잭션 기반 SQL/의사코드로 고치세요.
reward(id PK, member_id, status), wallet(id PK,balance).
외부 HTTP 부수효과는 없습니다.`,`BEGIN;
UPDATE reward SET status='DONE'
WHERE id=:rewardId AND status='PENDING';

if (영향 행 수 == 1) {
  UPDATE wallet SET balance=balance+1000 WHERE id=:memberId;
  if (지갑 갱신 실패) ROLLBACK;
  else COMMIT;
} else {
  ROLLBACK; // 신규 지급 없음. 기존 상태 확인 후 응답
}
memberId는 검증된 reward의 소유자로 결정합니다. 동일 연결·트랜잭션 사용.`,'원본에서는 두 요청 모두 SELECT를 통과할 수 있습니다. 조건부 상태 변경에 성공한 요청만 지급하고 상태와 잔액을 함께 커밋합니다. 실패 시 상태 변경도 롤백해야 합니다.');
function practiceFullView(){return heading('WRITTEN TEST PRACTICE','직접 풀어보는 사전테스트 20제','Java 출력·구현 10문제 · SQL 작성·디버깅 7문제 · 실행 추적·Spring·로직 수정 3문제')+`<div class="notice">모두 직접 구성한 연습 문제입니다. 다날의 실제 15분 지류시험 문항은 확인되지 않았습니다. 코드 조각은 필요한 import와 클래스 문맥을 가정하며, SQL은 MySQL 8.0 기준입니다. 입력한 풀이는 브라우저에 저장됩니다. 자동 실행·채점은 하지 않습니다.</div><p class="muted">15분 연습 예시: 1·11·17번 / 5·15·19번. 각 묶음은 자체 구성입니다.</p>${practiceProblems.map((p,i)=>`<article class="card"><span class="tag">${i+1} / 20 · ${esc(p.type)}</span><h2 style="margin-top:14px">${esc(p.title)}</h2><pre>${esc(p.prompt)}</pre><h4>내 풀이</h4>${note('written-v2-'+i,'출력 결과, SQL 또는 수정 코드를 먼저 적어보세요.')}<details class="solution"><summary>정답과 해설 보기</summary><h4>정답 / 가능한 풀이</h4><pre>${esc(p.answer)}</pre><h4>해설 · 확인할 포인트</h4><p>${esc(p.explain)}</p></details></article>`).join('')}${refs(['java','mysql','spring'])}`;}


const quickProblems=[
  [
    "회원별 결제 합계",
    "SQL",
    "orders(member_id, amount, status)\nPAID 주문의 회원별 합계가 10000 이상인 회원을 조회하세요.",
    "SELECT member_id, SUM(amount) AS total\nFROM orders\nWHERE status = 'PAID'\nGROUP BY member_id\nHAVING SUM(amount) >= 10000;",
    "WHERE는 행 필터, HAVING은 집계 결과 필터입니다."
  ],
  [
    "주문 없는 회원도 조회",
    "SQL",
    "members(id), orders(id, member_id)\n주문이 없는 회원도 포함해 회원별 주문 수를 구하세요.",
    "SELECT m.id, COUNT(o.id) AS cnt\nFROM members m\nLEFT JOIN orders o ON o.member_id = m.id\nGROUP BY m.id;",
    "COUNT(*)는 주문 없는 회원도 1로 셀 수 있으므로 오른쪽 PK를 셉니다."
  ],
  [
    "잔액 부족 방지",
    "DB",
    "wallet(id, balance), InnoDB.\nid=1의 잔액이 10000일 때 7000 차감 요청 2개가 동시에 옵니다.\n잔액이 음수가 되지 않는 UPDATE를 쓰세요.",
    "UPDATE wallet\nSET balance = balance - 7000\nWHERE id = 1 AND balance >= 7000;\n\n영향받은 행이 1이면 성공, 0이면 차감되지 않음.",
    "같은 행 갱신을 DB가 직렬화합니다. 두 요청이 각각 커밋하면 한 번만 차감되어 3000이 남습니다."
  ],
  [
    "롤백 전 값 읽기",
    "DB",
    "A가 잔액을 바꾸고 아직 커밋하지 않았습니다.\nB가 바뀐 값을 읽었는데 A가 롤백했습니다.\n어떤 현상이며 어떤 수준부터 방지하나요?",
    "Dirty Read입니다.\nREAD COMMITTED 이상에서 방지합니다.",
    "READ UNCOMMITTED는 커밋되지 않은 변경을 읽을 수 있습니다."
  ],
  [
    "결제 타임아웃",
    "상황",
    "결제 요청 후 응답이 끊겼습니다.\n새 거래번호로 바로 다시 요청해도 될까요?",
    "바로 재요청하지 않습니다.\n기존 거래번호로 결과를 조회하고,\n상대 API의 멱등성 계약에 맞춰 재시도합니다.",
    "상대 서버에서는 결제가 끝났을 수 있습니다. 타임아웃은 최종 실패 확정이 아닙니다."
  ],
  [
    "문자열 비교",
    "Java",
    "String a = new String(\"pay\");\nString b = \"pay\";\nSystem.out.println(a == b);\nSystem.out.println(a.equals(b));",
    "false\ntrue",
    "==는 참조 동일성, String.equals는 문자열 내용 비교입니다."
  ],
  [
    "RAM을 쉽게 설명하기",
    "개념 설명",
    "컴퓨터를 모르는 사람에게 RAM을 한두 문장으로 설명하세요.",
    "RAM은 컴퓨터가 지금 작업할 자료를 펼쳐두는 책상과 같습니다.\n보통 전원을 끄면 내용이 사라지고, SSD는 자료를 보관하는 서랍에 가깝습니다.",
    "2018년 작성 후기의 쉬운 RAM 설명 주제를 재구성했습니다. 현재 시험 기출이라는 뜻은 아닙니다."
  ],
  [
    "두 요청의 중복 지급",
    "상황",
    "두 요청이 동시에 PENDING 상태를 읽고 각각 포인트를 지급합니다.\n어떻게 고칠까요?",
    "한 트랜잭션에서\nUPDATE reward SET status='DONE'\nWHERE id=:id AND status='PENDING';\n\n영향받은 행이 1인 요청만 포인트를 지급합니다.\n상태 변경과 포인트 지급을 함께 커밋하거나 롤백합니다.",
    "단순 SELECT 확인 뒤 UPDATE하면 두 요청 모두 통과할 수 있습니다. 고유 거래키도 함께 검토합니다."
  ]
];
function practiceView(){return heading('QUICK PRACTICE','짧게 풀어보는 핵심 8문제','SQL 3개 → 개념·상황 5개. 먼저 풀고 정답을 펼쳐보세요.')+`<div class="notice">잡플래닛 개발직 후기에서 SQL·DB·필기시험 주제를 확인하고 직접 만든 연습입니다. 실제 시험지를 복원한 것이 아닙니다. SQL은 MySQL 8.0 기준입니다.</div>${quickProblems.map(([title,type,prompt,answer,why],i)=>`<article class="card"><span class="tag">${i+1} / 8 · ${esc(type)}</span><h2>${esc(title)}</h2><pre>${esc(prompt)}</pre>${note('quick-dec9-'+i,'짧게 답을 적어보세요.')}<details class="solution"><summary>정답과 해설 보기</summary><pre>${esc(answer)}</pre><p>${esc(why)}</p></details></article>`).join('')}<a href="#practice-full">기존 심화 연습 20문제 보기 →</a>`;}

