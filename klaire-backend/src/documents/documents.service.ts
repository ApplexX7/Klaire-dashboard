import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Document } from './entities/document.entity';
import { CreateDocumentDto } from './dto/create-document.dto';
import { UpdateDocumentDto } from './dto/update-document.dto';

@Injectable()
export class DocumentsService {
  constructor(
    @InjectRepository(Document)
    private readonly documentRepository: Repository<Document>,
  ) {}

  async create(createDocumentDto: CreateDocumentDto): Promise<Document> {
    const document = this.documentRepository.create(createDocumentDto);
    return await this.documentRepository.save(document);
  }

  async findAll(): Promise<Document[]> {
    return await this.documentRepository.find({
      order: {
        createdAt: 'DESC',
      },
    });
  }

  async updateStatus(
    id: number,
    updateDocumentDto: UpdateDocumentDto,
  ): Promise<Document> {
    const document = await this.documentRepository.findOne({ where: { id } });
    
    if (!document) {
      throw new NotFoundException(`Document with ID ${id} not found`);
    }

    document.status = updateDocumentDto.status;
    return await this.documentRepository.save(document);
  }

  async getStats(): Promise<Array<{ status: string; total_pages: number }>> {
    const results = await this.documentRepository
      .createQueryBuilder('document')
      .select('document.status', 'status')
      .addSelect('SUM(document.pageCount)', 'total_pages')
      .groupBy('document.status')
      .getRawMany();

    return results.map((result) => ({
      status: result.status,
      total_pages: parseInt(result.total_pages, 10),
    }));
  }
}