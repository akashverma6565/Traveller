import {
    Column, Entity, JoinColumn, JoinTable, ManyToMany, ManyToOne, PrimaryGeneratedColumn
} from "typeorm";
    

@Entity()
export class PackageEntity {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({type: "varchar", nullable: false})
    name: string;   

    @Column({type: "varchar", nullable: false}) 
    description: string;

    @Column({type: "varchar", nullable: false})
    price: string;

}