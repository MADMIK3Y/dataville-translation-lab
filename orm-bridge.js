'use strict';
const sales=[
  {id:101,customer:'Ava',amount:1200,status:'Paid'},
  {id:102,customer:'Ben',amount:35,status:'Paid'},
  {id:103,customer:'Ava',amount:340,status:'Pending'},
  {id:104,customer:'Cora',amount:1100,status:'Paid'},
  {id:105,customer:'Ben',amount:90,status:'Returned'},
  {id:106,customer:'Drew',amount:450,status:'Paid'},
  {id:107,customer:'Cora',amount:40,status:'Pending'},
  {id:108,customer:'Eli',amount:null,status:'Pending'}
];
const $=id=>document.getElementById(id);
let step=0;
const model=`from sqlalchemy import create_engine, select
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, Session

class Base(DeclarativeBase):
    pass

class Sale(Base):
    __tablename__ = "sales"
    id: Mapped[int] = mapped_column(primary_key=True)
    customer: Mapped[str]
    amount: Mapped[int | None]
    status: Mapped[str]

engine = create_engine("sqlite:///sales.db")
Base.metadata.create_all(engine)`;
const sqlModel=`CREATE TABLE IF NOT EXISTS sales (
    id INTEGER PRIMARY KEY,
    customer VARCHAR NOT NULL,
    amount INTEGER,
    status VARCHAR NOT NULL
);`;
const stages=[
  {title:'Define the map',story:'The mapped Sale class describes the table and its columns. create_all creates missing tables; it does not update an existing table definition.',hook:'Model = blueprint, object = one sale, table = stored rows.',caution:'A regular Python class does not become a table by itself.'},
  {title:'Add to the session',story:'Make a Sale object from the selected source record and mark it as pending in the session.',hook:'add = put the work order on the clipboard.',caution:'Pending work is not durable. SQLAlchemy can flush pending INSERTs before a query, but those writes still belong to an uncommitted transaction.'},
  {title:'Commit the transaction',story:'Commit flushes pending changes and finalizes the transaction. A later session can read the saved record.',hook:'commit = file the work order in the database.',caution:'Run the example against a fresh table, or use a new ID. Reusing a primary key will raise an integrity error.'},
  {title:'Query and verify',story:'Open a new session and select the saved ID. Compare the returned columns with the source record.',hook:'Read it back from the shelf; do not just inspect the object in your hand.',caution:'Seeing a successful run or printing the original object does not prove that the row was stored correctly.'}
];
function render(){
  const sale=sales.find(x=>x.id===Number($('sale').value));
  const s=stages[step], amount=sale.amount===null?'None':String(sale.amount);
  $('stage-title').textContent=s.title;
  $('stage-story').textContent=s.story;
  $('stage-hook').textContent=s.hook;
  $('stage-caution').textContent=s.caution;
  document.querySelectorAll('[data-step]').forEach((button,i)=>{
    if(i===step)button.setAttribute('aria-current','step');else button.removeAttribute('aria-current');
  });
  const object=`sale = Sale(id=${sale.id}, customer=${JSON.stringify(sale.customer)}, amount=${amount}, status=${JSON.stringify(sale.status)})`;
  const quoted=s=>"'"+s.replaceAll("'","''")+"'";
  const insert=`INSERT INTO sales (id, customer, amount, status)
VALUES (${sale.id}, ${quoted(sale.customer)}, ${sale.amount===null?'NULL':sale.amount}, ${quoted(sale.status)});`;
  $('orm-code').textContent=[
    model,
    model+'\n'+object+'\nsession = Session(engine)\nsession.add(sale)  # pending',
    model+'\n'+object+'\nwith Session(engine) as session:\n    session.add(sale)\n    session.commit()',
    model+'\n# After saving the selected sale, verify in a NEW session.\nwith Session(engine) as session:\n    saved = session.scalars(\n        select(Sale).where(Sale.id == '+sale.id+')\n    ).one()\n    print(saved.id, saved.customer, saved.amount, saved.status)'
  ][step];
  $('sql-code').textContent=[
    sqlModel,
    sqlModel+'\n-- No committed row yet. The INSERT may be sent on flush.\n-- It remains part of the open transaction.',
    sqlModel+'\nBEGIN;\n'+insert+'\nCOMMIT;',
    'SELECT id, customer, amount, status\nFROM sales\nWHERE id = '+sale.id+';'
  ][step];
  $('database').replaceChildren();
  if(step>=2){
    const row=document.createElement('tr');
    [sale.id,sale.customer,sale.amount===null?'NULL':sale.amount,sale.status].forEach(value=>{
      const cell=document.createElement('td');cell.textContent=String(value);row.append(cell);
    });
    $('database').append(row);
  }
  $('state').textContent=step<2?'No committed row yet. The selected object exists only in the example session.':
    step===2?'The selected row is now committed in the simulated SQLite table.':
    'The new-session query returns the selected row. Compare its ID and values with the original.';
}
for(const sale of sales){
  const option=document.createElement('option');option.value=String(sale.id);
  option.textContent=`${sale.id} · ${sale.customer} · ${sale.amount===null?'NULL':'$'+sale.amount}`;
  $('sale').append(option);
}
$('sale').addEventListener('change',render);
document.querySelectorAll('[data-step]').forEach(button=>button.addEventListener('click',()=>{
  step=Number(button.dataset.step);render();
}));
render();
