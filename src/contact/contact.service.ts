import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Contact } from './contact.entity';
import { Repository } from 'typeorm';
import { CreateContactDto } from './dto/create-contact.dto';

@Injectable()
export class ContactService {
   constructor(
    @InjectRepository(Contact)
    private contactRepo: Repository<Contact>,  
   ){}

  create(dto: CreateContactDto) {
    const contact = this.contactRepo.create(dto);
    return this.contactRepo.save(contact);
  }

  findAll() {
    return this.contactRepo.find({ order: { createdAt: 'DESC' } });
  }
  
}
