export interface ContactDto {
  name: string;
  phone: string;
  email: string;
  comment: string;
}

export interface ContactResponseDto {
  success: boolean;
  message: string;
}
