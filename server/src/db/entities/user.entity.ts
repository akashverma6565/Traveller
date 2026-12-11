import { Column, Entity, JoinColumn, JoinTable, ManyToMany, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Role } from "./role.entity.js";

@Entity()
export class UserEntity{
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({type: "varchar", nullable: false})
    first_name: string;

    @Column({type: 'varchar'})
    last_name: string;

    @Column({type: "varchar", nullable: false, unique: true})
    email: string;

    @Column()
    mobile_number: string;

    @Column({type: "varchar"})
    password: string;

    @ManyToMany(() => Role, (role) => role.users)
    @JoinTable()
    roles: Role[];

    // @ManyToOne(() => Role, (role) => role.id)
    // @JoinColumn({ name: 'role_id' })
    // role: Role;

    @Column()
    city: string;
    
    @Column()
    country: string;

    @Column({type: "boolean", default: true})
    is_active: boolean;
}