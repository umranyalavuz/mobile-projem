# backend/main.py

from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field
import uvicorn
import time

# 1. Veri Modeli Tanımlama (Pydantic)
class LoginRequest(BaseModel):
    email: str = Field(..., example="user@example.com")
    password: str = Field(..., example="sifre123")

# 2. FastAPI Uygulamasını Başlatma
app = FastAPI(title="Mobil Uygulama API")

# Basit bir kullanıcı veritabanı simülasyonu
USERS_DB = { # Test amaçlı giriş yapmak için buraya istediğiniz e-posta ve şifreyi ekleyebilirsiniz.
}

# 3. Kök Endpoint
@app.get("/")
def read_root():
    return {"message": "FastAPI sunucusu çalışıyor!"}

# 4. Login Endpoint'i
@app.post("/login")
def login(request: LoginRequest):
    time.sleep(1) # Cevap verme gecikmesi ekleyelim

    if request.email in USERS_DB and USERS_DB[request.email] == request.password:
        return {"success": True, "message": "Giriş Başarılı!", "token": "fake-jwt-token-12345"}
    else:
        # 401 Unauthorized hatası döndür
        raise HTTPException(
            status_code=401, 
            detail="Hatalı E-posta veya Şifre"
        )

# 5. Sunucuyu Başlatma (Geliştirme Amaçlı)
if __name__ == "__main__":
    # Host: "0.0.0.0" mobil cihazların erişebilmesi için KRİTİKTİR.
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)