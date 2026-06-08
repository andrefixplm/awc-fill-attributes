# AWC Fill Attributes Backend

## API Requirements

```
fastapi==0.115.0
uvicorn[standard]==0.30.0
python-multipart==0.0.12
pydantic==2.9.0
python-dotenv==1.0.1
psycopg2-binary==2.9.9
oracledb==2.0.0
python-jose[cryptography]==3.3.0
```

## Setup

```bash
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

## Run

```bash
source venv/bin/activate
uvicorn app.main:app --reload --port 8100
```

## Environment Variables

```
DATABASE_URL=postgresql://user:pass@localhost/dbname
ORACLE_URL=oracle://user:pass@localhost:1521/service
API_TOKEN=your-api-token
TC_SERVER_URL=http://tc-server:8080
```