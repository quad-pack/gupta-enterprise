# Gupta Enterprise Website — Deployment Guide

This Next.js 15 website is verified and ready to publish on **Vercel** and connect to **`gupta-enterprise.com`**.

## Setup Status
- **Vercel Account / Team Connected:** `quad-pack` (`team_Vuejzrh0xC6vZ7PJmPxddbZR` — `Ananda`)
- **GitHub Connection on Vercel:** Active (`github.com/quad-pack`)
- **Local Git Branch:** `main` (clean production build committed)

## Step 1: Create Empty GitHub Repo (One-Time, ~10 sec)
1. Go to https://github.com/new while signed in as `quad-pack`.
2. Repository name: **`gupta-enterprise`**
3. Keep **"Add a README file"**, **".gitignore"**, and **"License"** unchecked (empty repository).
4. Click **Create repository**.

## Step 2: Push & Deploy Live to Vercel
Once `quad-pack/gupta-enterprise` exists, push this local repository and deploy to Vercel:
```powershell
git remote add origin https://github.com/quad-pack/gupta-enterprise.git
git push -u origin main
```

Then Vercel builds and serves the production deployment automatically (or via `create_git_project` in Antigravity).

## Step 3: Point `gupta-enterprise.com` (GoDaddy DNS) to Vercel
In your domain registrar's DNS management for **`gupta-enterprise.com`** (after adding `gupta-enterprise.com` and `www.gupta-enterprise.com` in Vercel Project → Settings → Domains):

| Type | Name | Value | Notes |
| :--- | :--- | :--- | :--- |
| **A** | `@` | `76.76.21.21` | Points root domain `gupta-enterprise.com` to Vercel |
| **CNAME** | `www` | `cname.vercel-dns.com.` | Redirects/resolves `www.gupta-enterprise.com` |

*Remove any legacy GoDaddy/WordPress `A` record for `@` before adding `76.76.21.21` so SSL activates cleanly.*
