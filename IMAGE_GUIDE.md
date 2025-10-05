# How to Add Unique Car Images

## The Problem
Currently, some cars are showing the same images because they're using duplicate image URLs.

## Solution: Add Your Own Images

### Option 1: Use Local Images (RECOMMENDED)

1. **Create an images folder:**
   - Create a folder named `images` in your project directory
   - Inside, create a subfolder named `cars`

2. **Download car images:**
   - Visit [Unsplash](https://unsplash.com/s/photos/car)
   - Search for specific car models (e.g., "Toyota Corolla Cross", "Honda Civic")
   - Download high-quality images (recommended size: 800x600px)

3. **Name your images:**
   - `toyota-corolla-cross.jpg`
   - `honda-civic.jpg`
   - `nissan-x-trail.jpg`
   - `mitsubishi-outlander.jpg`
   - `suzuki-swift.jpg`
   - `toyota-prius.jpg`
   - `honda-crv.jpg`
   - `nissan-march.jpg`
   - `mitsubishi-lancer.jpg`
   - `suzuki-ertiga.jpg`
   - `toyota-camry.jpg`
   - `honda-accord.jpg`

4. **Update script.js:**
   Replace the image URLs with local paths:
   ```javascript
   image: "images/cars/toyota-corolla-cross.jpg",
   ```

### Option 2: Use Different Unsplash URLs

Edit `script.js` and replace each car's image URL with a unique one:

**Car 1 - Toyota Corolla Cross:**
```javascript
image: "https://images.unsplash.com/photo-1549317336-206569e8475c?w=500&h=300&fit=crop",
```

**Car 2 - Honda Civic:**
```javascript
image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=500&h=300&fit=crop",
```

**Car 3 - Nissan X-Trail:**
```javascript
image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=500&h=300&fit=crop",
```

**Car 4 - Mitsubishi Outlander:**
```javascript
image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=500&h=300&fit=crop",
```

**Car 5 - Suzuki Swift:**
```javascript
image: "https://images.unsplash.com/photo-1583267746897-f3fe46a83a8e?w=500&h=300&fit=crop",
```

**Car 6 - Toyota Prius:**
```javascript
image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=500&h=300&fit=crop",
```

**Car 7 - Honda CR-V:**
```javascript
image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=500&h=300&fit=crop",
```

**Car 8 - Nissan March:**
```javascript
image: "https://images.unsplash.com/photo-1583267746897-f3fe46a83a8e?w=500&h=300&fit=crop",
```

**Car 9 - Mitsubishi Lancer:**
```javascript
image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=500&h=300&fit=crop",
```

**Car 10 - Suzuki Ertiga:**
```javascript
image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=500&h=300&fit=crop",
```

**Car 11 - Toyota Camry:**
```javascript
image: "https://images.unsplash.com/photo-1583267746897-f3fe46a83a8e?w=500&h=300&fit=crop",
```

**Car 12 - Honda Accord:**
```javascript
image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=500&h=300&fit=crop",
```

### Option 3: Find Specific Car Images

Visit these websites to find brand-specific car images:
- **Unsplash**: https://unsplash.com/s/photos/car
- **Pexels**: https://www.pexels.com/search/car/
- **Pixabay**: https://pixabay.com/images/search/car/

Search for specific models:
- "Toyota Corolla Cross 2023"
- "Honda Civic 2022"
- etc.

## Quick Fix Instructions

1. Open `script.js` in your text editor
2. Find the car inventory section (starts around line 1)
3. For each car, replace the `image:` URL with a unique one
4. Save the file
5. Refresh your browser

## Need Help?

If you need help finding specific car images or updating the URLs, let me know which cars you want to update and I can help you find the right images!
