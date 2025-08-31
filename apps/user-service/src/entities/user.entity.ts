import { PUBLIC } from '../constants/database';
import { TB_USERS } from '../enums/table-users.enum';
import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity({
  name: TB_USERS.USERS,
  schema: PUBLIC, // schema name
})
export class UserEntity {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({name:"firt_name"})
    firstName: string;

    @Column({name:"last_name"})
    lastName: string;

    @Column()
    email: string;

    @CreateDateColumn({name:"created_at"})
    createdAt: Date;

    @DeleteDateColumn({name:"deleted_at"})
    deletedAt: Date;

    @UpdateDateColumn({name:"updated_at"})
    updatedAt: Date;
}
