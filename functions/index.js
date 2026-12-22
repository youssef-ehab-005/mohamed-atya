const {onCall,HttpsError}=require('firebase-functions/v2/https');
const {initializeApp}=require('firebase-admin/app');
const {getFirestore,FieldValue}=require('firebase-admin/firestore');
initializeApp();const db=getFirestore();
exports.approvePaymentRequest=onCall(async request=>{
 if(!request.auth)throw new HttpsError('unauthenticated','يجب تسجيل الدخول');
 const admin=await db.doc('admins/'+request.auth.uid).get();
 if(!admin.exists)throw new HttpsError('permission-denied','غير مصرح');
 const requestId=request.data&&request.data.requestId;
 if(typeof requestId!=='string'||!requestId)throw new HttpsError('invalid-argument','requestId مطلوب');
 const paymentRef=db.doc('paymentRequests/'+requestId);
 await db.runTransaction(async tx=>{
  const snap=await tx.get(paymentRef);if(!snap.exists)throw new HttpsError('not-found','طلب الدفع غير موجود');
  const p=snap.data();if(p.status!=='pending')throw new HttpsError('failed-precondition','تمت مراجعة الطلب');
  tx.set(db.doc('entitlements/'+p.uid+'_'+p.courseId),{uid:p.uid,courseId:p.courseId,requestId,grantedAt:FieldValue.serverTimestamp()});
  tx.update(paymentRef,{status:'approved',reviewedAt:FieldValue.serverTimestamp(),reviewedBy:request.auth.uid});
 });
 return {ok:true};
});
