import { Controller, Get ,Post,Patch, Body, Delete, ParseIntPipe, Param,Put} from "@nestjs/common";
import { get } from "http";
import { PackageService } from "./package.service.js"; 
import { CreatePackageDto } from "./dto/create.package.js";
import { UpdatePackageDto } from "./dto/update.package.js";


@Controller('package'  )
export class PackageController {
    constructor(private readonly PackageService: PackageService) {}

@Get()
findAll() {
    return this.PackageService.findAll();
}

@Post()
create(@Body() CreatePackageDto: CreatePackageDto) {
   return this.PackageService.create(CreatePackageDto);
}

@Delete(':id')
async remove(@Param('id') id: string) {
    return this.PackageService.delete(id);
}  

@Patch(':id')
update(@Param('id') id: string, @Body() updatePackageDto: UpdatePackageDto) {
    return this.PackageService.update(id, updatePackageDto);
}  

@Put(':id')
updatePackage(@Param('id') id: string, @Body() createPackageDto: CreatePackageDto) {
    return this.PackageService.updatePackage(id, createPackageDto); 

}
}