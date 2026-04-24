export type 학년 =
  | "초1"
  | "초2"
  | "초3"
  | "초4"
  | "초5"
  | "초6"
  | "중1"
  | "중2"
  | "중3"
  | "고1"
  | "고2"
  | "고3";

export type 요일 = "월" | "화" | "수" | "목" | "금" | "토";

export type 과목 = "수학" | "영어" | "국어";

export interface 교재 {
  id: string;
  이름: string;
  과목: 과목;
  전체페이지: number;
  현재페이지: number;
  최근수업일: string;
  메모: string;
}

export interface 학생 {
  id: string;
  이름: string;
  학년: 학년;
  학교: string;
  수업요일: 요일[];
  수업시간: string;
  교재목록: 교재[];
  성향메모: string;
  부모이름: string;
  부모연락처: string;
  등록일: string;
  색상: string;
}

export interface 타임테이블셀 {
  학생id: string;
  학생이름: string;
  과목: 과목;
  색상: string;
}

export interface 오늘수업 {
  시간: string;
  학생이름: string;
  과목: 과목;
  교재: string;
  색상: string;
}
