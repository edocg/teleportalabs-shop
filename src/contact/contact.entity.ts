import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('contacts')
export class Contact { 

  @PrimaryGeneratedColumn('uuid')
  id!: string;

   @Column()
  name!: string;

  @Column({ nullable: true })
  company!: string;

  @Column()
  email!: string;

  @Column()
  service!: string;

  @Column({ type: 'text', nullable: true })
  message!: string;

  @CreateDateColumn()
  createdAt!: Date;
}