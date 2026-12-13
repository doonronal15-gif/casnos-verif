CASNOS-VERIF — service indépendant de vérification

التشغيل:
1) ثبّت Node.js 18 أو أحدث.
2) افتح مجلد المشروع ونفّذ: npm install
3) عيّن مفتاح الإدارة ADMIN_KEY ثم نفّذ: npm start
4) افتح http://localhost:3000/?num_attest=رقم&hashcode=رمز

إضافة سجل إلى قاعدة البيانات تتم عبر POST /api/admin/certificates مع ترويسة x-admin-key وحقول JSON:
num_attest, hashcode, matricule, nom, prenom, naissance, date_ajout

ملاحظة: لا توجد بيانات حقيقية مضافة. لا تستخدم بيانات شخصية فعلية قبل تأمين الاستضافة، HTTPS، وصلاحيات الإدارة.
هذا مشروع مستقل باسم CASNOS-VERIF، ولا يمثل CASNOS أو يتبع لها، ولا يجوز تقديمه على أنه موقع رسمي أو استخدام شعارها أو نطاقها دون ترخيص.
