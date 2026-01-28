import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

export enum DocumentStatus {
  PENDING = 'PENDING',
  PROCESSED = 'PROCESSED',
  ARCHIVED = 'ARCHIVED',
}

@Entity('documents')
export class Document {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 255 })
  fileName: string;

  @Column({
    type: 'text',
    default: DocumentStatus.PENDING,
  })
  status: DocumentStatus;

  @Column({ type: 'integer' })
  pageCount: number;

  @Column({ type: 'json', nullable: true })
  metadata: Record<string, any>;

  @CreateDateColumn()
  createdAt: Date;
}