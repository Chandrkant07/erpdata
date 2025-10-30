Image proxy for GIET ERP student photos

What this does
- Runs a small Express server that fetches the GIET ERP StudentAcademicDetails page for a given id, finds a student photo URL on that page (or tries common direct endpoints), and returns the image bytes. This bypasses CORS/hotlinking when developing locally.

How to run
1. From the project folder `d:\projects\Hacker` install dependencies (you need Node.js >= 14):

```powershell
cd d:\projects\Hacker
npm install
npm start
```

2. The proxy listens on port 5000 by default. Example request your browser will make:

```
http://localhost:5000/image/9230
```

3. Keep the proxy running, then serve your static site (for example using Python's simple server) and open the page:

```powershell
# serve static files for the client
python -m http.server 8000
# open http://localhost:8000 in your browser
```

Notes and limitations
- This proxy is meant for local development only. Do not deploy it publicly without reviewing security and rate-limiting.
- If the ERP page requires authentication or the images are behind a login, the proxy will not be able to fetch them unless you provide session credentials.
- If the StudentAcademicDetails page structure changes, the scraper might need to be adjusted.
