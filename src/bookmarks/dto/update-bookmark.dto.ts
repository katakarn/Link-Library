import { IsOptional, IsString, IsUrl } from 'class-validator';

export class UpdateBookmarkDto {
    @IsString()
    @IsOptional()
    title?: string;

    @IsUrl()
    @IsOptional()
    url?: string;

    @IsString()
    @IsOptional()
    description?: string;
}