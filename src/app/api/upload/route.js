import { NextResponse } from 'next/server';
import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
  secure: true, // Ensures returned URLs always use https://
});