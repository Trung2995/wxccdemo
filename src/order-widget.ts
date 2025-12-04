import { LitElement, html, css } from "lit";
import { customElement, property, state } from "lit/decorators.js"

@customElement("order-widget")
export class OrderWidget extends LitElement {

@property() token? : String = "";
@property() agentID? : String = "";

@state()  orderlist:object [] = [];
@state() _timerInterval?: any;
 @state() myItems  = [];
 @state() agentEditID?: String | undefined  ="";
 @state() agentEditFirstName?: String  ="";
 @state() agentEditLastName?: String  ="";
 @state() agentEditAccountNumber?: String  ="";
 @state() agentEditModel?: String  ="";
 @state() agentEditStatus?: String  ="";
 @state() agentEditAddress?: String  ="";
 @state() isFormHidden :Boolean = true;

  agentEditOrder( o :any) {
    this.agentEditID= o.target.value;
  //  this.agentEditFirstName = o[1].target.value;
  //  this.agentEditLastName = o[2].target.value;
  //  this.agentEditAccountNumber = o[3].target.value;
  //  this.agentEditStatus = o[4].target.value;
  //  this.agentEditAddress = o[5].target.value;
   
  console.log("this is the value of o :");
  console.log(this.agentEditID);
  
   this.isFormHidden = false;
  }


async delOrder( e: any) {
const raw = "";

const requestOptions :object = {
  method: "DELETE",
  body: raw,
  redirect: "follow"
};

try {
  const response = await fetch(`https://orderai-388308187768.us-central1.run.app/agentdelete?deleteID=${e.target.value}`, requestOptions);
  const result = await response.json();
  console.log(` the result of the delete is ${result}`);
} catch (error) {
  console.error(error);
};}


async getOrders(){
const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");


const requestOptions: object = {
  method: "GET",
  headers: myHeaders,
  redirect: "follow"
};

try {
  const response = await fetch(`https://orderai-388308187768.us-central1.run.app/agentorder?agentID=${this.agentID}&token=${this.token}`, requestOptions);
  const result = await response.json();
  console.log(result);
  this.orderlist = result
} catch (error) {
  console.error(error);
};
};

 connectedCallback() {
        super.connectedCallback()
        this._timerInterval = setInterval(() => {this.isFormHidden = true, this.getOrders()}, 60000);
    }
    disconnectedCallback() {
        super.disconnectedCallback();
        clearInterval(this._timerInterval);
    };



    
    static styles = [
        css`
            :host{
            display: flex;
            flex-direction: column;
            border: solid 3px var(--md-primary-text-color);
            padding: 2em;
            color:var(--md-primary-text-color)
            }
            .title{
            text-align: center
            }
            table{
            display:table;
            border-collapse:collapse;
            border-spacing: 1vw;
            margin-top: 15px;
            }
            tr, th, td{
            border: solid 1px;
            text-align: center;
            }
            .hidden{
            display:none;
            }
        `
    ];

    render() {
        return html`
        <div class=${(this.isFormHidden) ? "hidden" : ""}>
          <h2 class="title">Please edit and submit</h2>
          <form action="https://orderai-388308187768.us-central1.run.app/agentedit" method="post">
            <label for="id" >ID: ID cannot be edited</label><br>
            <input type="text" id="agentOrderID"  name="agentOrderID" value=${this.agentEditID} readonly style="color: rgba(0, 0, 255, .5)"><br>
             <label for="model">Model:</label><br>
            <input type="text" id="agentOrderModel" name="agentOrderModel" ><br>
             <label for="status">Status:</label><br>
            <input type="text" id="agentOrderStatus" name="agentOrderStatus"  ><br>
            <input type="submit" style="margin-top: 10px; margin-left: 53px;" value="Submit">
        </form> 
        </div>

        <h1 class="title">Orders</h1>
        <button  @click=${this.getOrders}>Get Orders</button>
        <table>
            <thead>
                <th>Name </th>
                <th>Act #</th>
                <th> Model</th>
                <th> Status</th>
                <th>Delivery Address</th>
                <th>Delete</th>
            </thead>
                ${this.orderlist?.map((t: any) => html`
            <tbody>
                <td>${t.firstName} ${t.lastName}</td>
                <td>${t.accountNumber}</td>
                <td>${t.model}</td>
                <td>${t.status}</td>
                <td>${t.address}</td>
                <td><button value=${t._id} @click=${this.delOrder}>Delete</button></td>
                <td><button value=${t._id}  @click=${this.agentEditOrder}>Edit</button></td>

           </tbody>`)}
        </table>

        `
    }
}

declare global {
    interface HTMLElementTagNameMap {
        "order-widget": OrderWidget;
    }
}
