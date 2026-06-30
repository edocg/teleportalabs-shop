import { Body, Controller, Get, Post, UseGuards} from '@nestjs/common';
import { ContactService } from './contact.service';
import { CreateContactDto } from './dto/create-contact.dto';
import { ApiKeyGuard } from './api-key.guard';

@Controller('contact')
export class ContactController {
    constructor(private contactService: ContactService){}

  @Post()
  create(@Body() dto: CreateContactDto) {
    return this.contactService.create(dto);
  }

  @Get()
  @UseGuards(ApiKeyGuard)
  findAll() {
    return this.contactService.findAll();
  }
  
}
