step1(function(err, a) {
  if (err) return handleErr(err);
  step2(a, function(err, b) {
    if (err) return handleErr(err); // repetitive!
    if (b < 0) return done(null, -1); // early exit
    step3(b, function(err, c) {
      // ...
    });
  });
});
