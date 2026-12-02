import { ApiProperty } from '@nestjs/swagger';

export class MediaPaletteDto {
  @ApiProperty({
    pattern: '^#[0-9a-f]{6}$',
    description: 'Average of the most prominent hue family.',
  })
  dominant!: string;

  @ApiProperty({
    pattern: '^#[0-9a-f]{6}$',
    description: 'Saturation-weighted average of the image.',
  })
  average!: string;

  @ApiProperty({ pattern: '^#[0-9a-f]{6}$', description: 'Most saturated mid-lightness colour.' })
  accent!: string;
}
