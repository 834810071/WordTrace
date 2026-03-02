#!/usr/bin/env python3
from PIL import Image, ImageDraw, ImageFont
import os

# Create icons directory if it doesn't exist
os.makedirs('icons', exist_ok=True)

# Function to create a simple icon
def create_icon(size, filename):
    # Create a new image with white background
    img = Image.new('RGB', (size, size), color='white')
    d = ImageDraw.Draw(img)
    
    # Draw a blue circle
    radius = size // 3
    center = (size // 2, size // 2)
    d.ellipse([center[0]-radius, center[1]-radius, center[0]+radius, center[1]+radius], fill='blue')
    
    # Draw a white 'W' for WordTrace
    try:
        # Try to use a system font
        font = ImageFont.truetype('/System/Library/Fonts/Helvetica.ttc', size // 2)
    except:
        # Fallback to default font
        font = ImageFont.load_default()
    
    # Calculate text position
    text = 'W'
    bbox = d.textbbox((0, 0), text, font=font)
    text_width = bbox[2] - bbox[0]
    text_height = bbox[3] - bbox[1]
    text_x = center[0] - text_width // 2
    text_y = center[1] - text_height // 2
    
    d.text((text_x, text_y), text, fill='white', font=font)
    
    # Save the image
    img.save(f'icons/{filename}')
    print(f'Created {filename}')

# Create icons in different sizes
create_icon(16, 'icon16.png')
create_icon(48, 'icon48.png')
create_icon(128, 'icon128.png')

print('All icons created successfully!')