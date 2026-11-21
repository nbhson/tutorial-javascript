const scheduler = {
  name: " Scheduler",
  delay(fn) {
    setTimeout(fn, 10);  // fn chạy với default binding
  }
};
scheduler.delay(function() { console.log(this.name); }); // undefined
