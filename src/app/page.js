export default function Home() {
  return (
    <div className="container">

      <div className="header">
        <span style={{padding:"2%"}}>Header</span>
      </div>

      <div className="middle-container">

        <div className="div-left">
          <span style={{padding:"4%"}}>Article</span>
        </div>

        <div className="div-middle">
          <span style={{padding:"4%"}}>Aside</span>
        </div>

        <div className="div-right">
          <span style={{padding:"4%"}}>Nav</span>
        </div>

      </div>

      <div className="header">
        <span style={{padding:"2%"}}>Footer</span>
      </div>

    </div>
  );
}
