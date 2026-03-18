/**
 * @file scripts/resize-blog.ts
 *
 * Batch image processor for blog post images.
 *
 * Scans image files under public/images/blog/ (non-recursively) and
 * converts them into optimized WebP thumbnails.
 *
 * Transformations:
 * - Resize to 640x640
 * - Crop using `fit: cover`
 * - Convert to WebP (Quality: 80)
 *
 * Usage:
 * ts-node scripts/resize-blog.ts
 */

import sharp from "sharp";
import fs from "fs";
import path from "path";

// Paths relative to the project root
const INPUT_DIR = "public/images/blog";
const OUTPUT_DIR = "public/images/blog/optimized";

// Supported input formats
const SUPPORTED_EXTENSIONS = [".png", ".jpg", ".jpeg", ".webp", ".avif"];

async function convertBlogImages() {
    // Ensure the output directory exists
    if (!fs.existsSync(OUTPUT_DIR)) {
        fs.mkdirSync(OUTPUT_DIR, { recursive: true });
    }

    // Check if input directory exists
    if (!fs.existsSync(INPUT_DIR)) {
        console.error(`Error: Input directory "${INPUT_DIR}" does not exist.`);
        return;
    }

    // Collect all supported image files
    const entries = fs.readdirSync(INPUT_DIR, { withFileTypes: true });
    const imageFiles = entries
        .filter((e) => {
            const ext = path.extname(e.name).toLowerCase();
            return e.isFile() && SUPPORTED_EXTENSIONS.includes(ext);
        })
        .map((e) => e.name);

    if (imageFiles.length === 0) {
        console.warn(`No supported images found in ${INPUT_DIR}`);
        return;
    }

    console.log(`Found ${imageFiles.length} image(s). Processing…\n`);

    let successCount = 0;

    for (const filename of imageFiles) {
        const inputPath = path.join(INPUT_DIR, filename);

        // Create output filename: original_name.webp
        const nameWithoutExt = path.parse(filename).name;
        const outputPath = path.join(OUTPUT_DIR, `${nameWithoutExt}.webp`);

        try {
            await sharp(inputPath)
                .resize(415, 240, {
                    fit: "cover",
                    position: "centre"
                })
                .webp({ quality: 80 })
                .toFile(outputPath);

            console.log(`✓ Processed: ${filename} -> ${path.basename(outputPath)}`);
            successCount++;
        } catch (err) {
            console.error(`✗ Failed to process ${filename}:`, err);
        }
    }

    console.log(`\nFinished! ${successCount} image(s) written to ${OUTPUT_DIR}`);
}

// Run the script
convertBlogImages().catch((err) => {
    console.error("Critical script error:", err);
    process.exit(1);
});