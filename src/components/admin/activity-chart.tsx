import { BarChart3, CalendarDays } from "lucide-react";
import type { ActivityDay } from "@/lib/admin/activity-series";

const shortDate = new Intl.DateTimeFormat("en-NG",{day:"numeric",month:"short",timeZone:"UTC"});
const dayName = new Intl.DateTimeFormat("en-NG",{weekday:"short",timeZone:"UTC"});
function date(value:string){return new Date(value+"T00:00:00Z");}
export function ActivityChart({days}:{days:ActivityDay[]|null}) {
  const maxValue = Math.max(0,...(days??[]).flatMap(day=>[day.inquiries,day.content]));
  const step = Math.max(1,Math.ceil(maxValue/4));
  const scale = step*4;
  const totals = days?.reduce((sum,d)=>({inquiries:sum.inquiries+d.inquiries,content:sum.content+d.content}),{inquiries:0,content:0});
  return <section className="admin-analytics-card" aria-labelledby="admin-analytics-title">
    <div className="admin-chart-header">
      <div className="admin-chart-title"><span className="admin-chart-icon"><BarChart3 size={21} aria-hidden="true"/></span><div><h2 id="admin-analytics-title">Recent activity</h2><p>New inquiries and last-updated content records</p></div></div>
      <span className="admin-range"><CalendarDays size={15} aria-hidden="true"/> Last 7 days</span>
    </div>
    {days&&days.length&&totals ? <>
      <div className="admin-chart-summary"><div><span className="admin-legend-dot admin-legend-gold"/> New inquiries <strong>{totals.inquiries}</strong></div><div><span className="admin-legend-dot admin-legend-teal"/> Content records updated <strong>{totals.content}</strong></div></div>
      <div className="admin-chart-plot" aria-hidden="true">
        <div className="admin-chart-axis">{[4,3,2,1,0].map(n=><span key={n}>{n*step}</span>)}</div>
        <div className="admin-chart-columns">
          {days.map(day=><div className="admin-chart-day" key={day.date}>
            <div className="admin-chart-bars" title={`${shortDate.format(date(day.date))}: ${day.inquiries} inquiries, ${day.content} content records`}>
              <span className="admin-chart-bar admin-bar-gold" style={{height:`${day.inquiries/scale*100}%`}}/>
              <span className="admin-chart-bar admin-bar-teal" style={{height:`${day.content/scale*100}%`}}/>
            </div>
            <span className="admin-chart-date"><strong>{dayName.format(date(day.date))}</strong><small>{shortDate.format(date(day.date))}</small></span>
          </div>)}
        </div>
      </div>
      <div className="admin-chart-bottom"><span>{shortDate.format(date(days[0].date))} – {shortDate.format(date(days[days.length-1].date))} · WAT</span><span>{maxValue===0?"No recorded activity in this period.":"Based on current records, not an event log."}</span></div>
      <details className="admin-chart-details"><summary>View daily totals</summary><table><thead><tr><th>Date</th><th>New inquiries</th><th>Content updates</th></tr></thead><tbody>{days.map(day=><tr key={day.date}><th scope="row">{shortDate.format(date(day.date))}</th><td>{day.inquiries}</td><td>{day.content}</td></tr>)}</tbody></table></details>
    </> : <div className="admin-dashboard-empty" role="status"><BarChart3 size={28} aria-hidden="true"/><strong>Activity data unavailable</strong><p>Refresh to try again. No values are estimated.</p></div>}
  </section>;
}
