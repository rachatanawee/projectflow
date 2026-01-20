# Predicter

CRM Customer Purchase Prediction using Machine Learning

*Forked from [nexus2](https://codehub.csigroups.com/csird/nexus2)*

## Overview

Predicter is a machine learning application that predicts which customers are likely to make purchases based on CRM data. The system analyzes customer behavior patterns, transaction history, and demographic information to identify high-potential opportunities.

## Features

- **AI-Powered Predictions**: ML-based win/loss opportunity predictions
- **Interactive Data Grid**: Advanced table with sorting, filtering, pinning, and state persistence
- **CRM Data Analysis**: Comprehensive customer and opportunity analysis
- **Real-time Insights**: Instant prediction results and analytics
- **LDAP Authentication**: Secure access with CSI Group LDAP integration
- **Multi-language Support**: English and Thai localization
- **Export Capabilities**: CSV export for filtered data

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Frontend**: React 19 with TypeScript
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth + LDAP
- **UI**: Tailwind CSS + shadcn/ui
- **Data Grid**: TanStack Table v8
- **Internationalization**: next-intl

## Getting Started

### Prerequisites

- Bun 1.0+
- Supabase account
- LDAP server access (for authentication)

### Installation

1. Clone the repository
```bash
git clone https://codehub.csigroups.com/csird/crm-prediction.git
cd crm-prediction
```

2. Install dependencies
```bash
bun install
```

3. Set up environment variables
```bash
cp .env.example .env.local
```

Configure the following variables:
- `NEXT_PUBLIC_SUPABASE_URL`: Your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Supabase anonymous key
- `SUPABASE_SERVICE_ROLE_KEY`: Supabase service role key
- `LDAP_HOST`, `LDAP_PORT`, `LDAP_BIND_DN`, etc.: LDAP configuration

4. Run the development server
```bash
bun dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

1. **Login**: Sign in with your LDAP credentials
2. **View Predictions**: Browse AI-generated predictions in the data grid
3. **Filter & Sort**: Use filters and sorting to find specific opportunities
4. **Customize View**: Pin columns, resize, reorder, and hide/show columns
5. **Export Data**: Export filtered results to CSV
6. **Settings**: Manage users and system settings (admin only)

## Deployment

### Production Build

```bash
bun run build
bun start
```

### Docker Deployment

```bash
docker build -t crm-prediction .
docker run -p 3000:3000 crm-prediction
```

### CI/CD

GitLab CI/CD is configured but currently disabled. To enable:

Edit `.gitlab-ci.yml` and change:
```yaml
workflow:
  rules:
    - when: always  # Enable pipelines
```

## Configuration

### HTTP/HTTPS Support

The application supports both HTTP and HTTPS. Cookies are configured with:
- `secure: false` - Works with both HTTP and HTTPS
- `sameSite: 'lax'` - CSRF protection
- No `domain` restriction - Works with IP addresses and domain names

### Data Grid State Persistence

User preferences are automatically saved to localStorage:
- Column visibility
- Column order and sizing
- Column pinning (left/right)
- Sorting preferences

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for development guidelines.

## License

MIT
