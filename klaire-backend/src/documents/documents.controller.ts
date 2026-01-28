import {
  Controller,
  Get,
  Post,
  Patch,
  Body,
  Param,
  ParseIntPipe,
  ValidationPipe,
  UsePipes,
} from '@nestjs/common';
import { DocumentsService } from './documents.service';
import { CreateDocumentDto } from './dto/create-document.dto';
import { UpdateDocumentDto } from './dto/update-document.dto';
import { Document } from './entities/document.entity';

@Controller('documents')
@UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
export class DocumentsController {
  constructor(private readonly documentsService: DocumentsService) {}

  @Post()
  async create(@Body() createDocumentDto: CreateDocumentDto): Promise<Document> {
    return await this.documentsService.create(createDocumentDto);
  }

  @Get()
  async findAll(): Promise<Document[]> {
    return await this.documentsService.findAll();
  }

  @Get('stats')
  async getStats(): Promise<Array<{ status: string; total_pages: number }>> {
    return await this.documentsService.getStats();
  }

  @Patch(':id')
  async updateStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDocumentDto: UpdateDocumentDto,
  ): Promise<Document> {
    return await this.documentsService.updateStatus(id, updateDocumentDto);
  }
}