// Simple proxy server to fetch student images from GIET ERP pages
// Usage: node server.js
// Listens on port 5000 by default and exposes /image/:id

const express = require('express');
const fetch = require('node-fetch');
const cheerio = require('cheerio');
const cors = require('cors');
const { URL } = require('url');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());

// Helper to fetch URL and return buffer
async function fetchBuffer(url) {
    const res = await fetch(url, { redirect: 'follow' });
    if (!res.ok) throw new Error(`Fetch failed ${res.status}`);
    const contentType = res.headers.get('content-type') || 'application/octet-stream';
    const buffer = await res.buffer();
    return { buffer, contentType };
}

// Given the StudentAcademicDetails page for an id, try to find an image URL on the page
async function findImageUrlFromAcademicPage(id) {
    const pageUrl = `https://gietuerp.in/Student/StudentAcademicDetails?id=${id}`;
    const res = await fetch(pageUrl, { redirect: 'follow' });
    if (!res.ok) return null;
    const html = await res.text();
    const $ = cheerio.load(html);

    // Look for img tags that include StudentDocuments or end with common image extensions
    let found = null;
    $('img').each((i, el) => {
        const src = $(el).attr('src') || '';
        if (!src) return;
        const lower = src.toLowerCase();
        if (lower.includes('studentdocuments') || lower.endsWith('.jpg') || lower.endsWith('.jpeg') || lower.endsWith('.png')) {
            found = src;
            return false; // break
        }
    });

    if (!found) {
        // fallback: look for any link to StudentDocuments
        $('a').each((i, el) => {
            const href = $(el).attr('href') || '';
            if (href.toLowerCase().includes('studentdocuments')) {
                found = href;
                return false;
            }
        });
    }

    if (!found) return null;

    // Resolve relative URLs
    try {
        const resolved = new URL(found, pageUrl).toString();
        return resolved;
    } catch (e) {
        return found;
    }
}

app.get('/image/:id', async (req, res) => {
    const id = req.params.id;
    if (!id) return res.status(400).send('Missing id');

    try {
        // Step 1: try common direct image URL pattern
        const directCandidates = [
            `https://gietuerp.in/StudentDocuments/${id}.jpg`,
            `https://gietuerp.in/StudentDocuments/${id}.JPG`,
            `https://gietuerp.in/Student/StudentPhoto?id=${id}`,
            `https://gietuerp.in/Student/GetStudentPhoto?id=${id}`
        ];

        for (const url of directCandidates) {
            try {
                const { buffer, contentType } = await fetchBuffer(url);
                // If content-type looks like image, return it
                if (contentType.startsWith('image/')) {
                    res.set('Content-Type', contentType);
                    return res.send(buffer);
                }
            } catch (e) {
                // ignore and try next
            }
        }

        // Step 2: fetch the academic details page and scrape an image URL
        const imageUrl = await findImageUrlFromAcademicPage(id);
        if (!imageUrl) return res.status(404).send('Image not found on academic page');

        const { buffer, contentType } = await fetchBuffer(imageUrl);
        if (!contentType.startsWith('image/')) return res.status(404).send('Found resource is not an image');

        res.set('Content-Type', contentType);
        res.send(buffer);
    } catch (err) {
        console.error('Proxy error:', err.message || err);
        res.status(500).send('Proxy error');
    }
});

app.listen(PORT, () => {
    console.log(`Image proxy listening on http://localhost:${PORT}`);
});
