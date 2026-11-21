function configure() {
  const config = { debug: true };
  
  const setup = () => {
    const init = () => {
      const ready = () => {
        console.log(this.debug); // → undefined (this của configure() = global/undefined)
      };
      ready();
    };
    init();
  };
  setup();
}
configure.call(config); // still undefined — configure's this is set by call but arrow captures at declaration
