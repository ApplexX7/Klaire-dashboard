import { IsEnum } from 'class-validator';
import { DocumentStatus } from '../entities/document.entity';

export class UpdateDocumentDto {
  @IsEnum(DocumentStatus, {
    message: 'status must be one of: PENDING, PROCESSED, ARCHIVED',
  })
  status: DocumentStatus;
}