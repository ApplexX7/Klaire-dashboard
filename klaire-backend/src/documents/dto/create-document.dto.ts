import { IsString, IsNotEmpty, IsInt, Min, IsObject, IsOptional } from 'class-validator';

export class CreateDocumentDto {
  @IsString()
  @IsNotEmpty()
  fileName: string;

  @IsInt()
  @Min(1, { message: 'pageCount must be a positive integer' })
  pageCount: number;

  @IsObject()
  @IsOptional()
  metadata?: Record<string, any>;
}