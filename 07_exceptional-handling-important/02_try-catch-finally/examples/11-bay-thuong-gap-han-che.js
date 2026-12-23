   // ❌ Nest quá sâu
   try { try { try { risky(); } catch(e1) {} } catch(e2) {} } catch(e3) {}
   // ✅ Một tầng catch ở nơi phù hợp
