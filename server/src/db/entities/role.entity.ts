import { Entity,PrimaryGeneratedColumn,Column,CreateDateColumn,UpdateDateColumn, ManyToMany, OneToMany} from "typeorm";
import { UserEntity } from "./user.entity.js";

@Entity('roles')
export class Role{
  @PrimaryGeneratedColumn()
  id:number;

  @Column({type : 'varchar' , length:50, unique: true})
  name: string;

  @Column ({type:'varchar',length:100 })
  display_name : string;

  @Column({type:'text' ,nullable:true})
  description: string | null;

  @Column({ type: 'jsonb' })
  permissions: string[];

  @Column({ type: 'boolean', default: false })
  is_system_role: boolean;

  @Column({ type: 'boolean', default: true })
  is_active: boolean;

  @ManyToMany(() => UserEntity, (user) => user.roles)
  users: UserEntity[];

  // @OneToMany(() => UserEntity, (user) => user.role)
  // users: UserEntity[];

  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updated_at: Date;
}
