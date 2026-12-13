export interface Success<T> {
  data?: T;
  message: string;
}

export interface Fail {
  message: string;
  errors: string[];
}
