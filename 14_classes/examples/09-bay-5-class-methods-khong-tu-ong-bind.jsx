class MyComponent extends React.Component {
  handleClick() { console.log(this.state); }
  render() {
    return <button onClick={this.handleClick}>Click</button>;
    // ❌ this.handleClick là undefined khi gọi
    // Fix: constructor bind hoặc arrow method
  }
}
