// "Show our work" (website v3 Option A, 6 Dec 2026): the real screens in a tech style. Sample data for illustration.
import { L } from './Lang'

export default function ShowWork() {
  return (
    <section className="work" id="work">
      <div className="wrap">
        <div className="head">
          <div className="eyebrow"><L zh="我们的作品" en="Show our work" /></div>
          <h2><L zh="里面真正的样子。" en="What it really looks like inside." /></h2>
          <p><L zh="这些是你的团队每个月用的画面：从一叠单据，到你自己的会计软件里已批准的分录。"
                en="These are the screens your team uses every month: from a pile of documents to approved entries in your own accounting software." /></p>
        </div>

        <div className="bento">
          <div className="tile3 t-flow">
            <div className="fig"><span>FIG 01 · DOCUMENT TO BOOKS</span><b><L zh="4 个步骤" en="4 steps" /></b></div>
            <h3><L zh="从一张供应商 bill，到进账" en="From a supplier bill to a posted entry" /></h3>
            <div className="vis">
              <div className="flow3">
                <div className="node">
                  <div className="lbl"><i>1</i><L zh="放进 Drive" en="Drop in Drive" /></div>
                  <div className="doc"><b>INVOICE INV-2291</b><div className="ln" /><div className="ln" style={{ width: '70%' }} /><div className="ln" style={{ width: '85%' }} /><div className="tot"><span>Total</span><span>RM 412.35</span></div></div>
                </div>
                <div className="arrow" />
                <div className="node">
                  <div className="lbl"><i>2</i><L zh="Claude 读取" en="Claude reads" /></div>
                  <div className="json">{'{\n  '}<span className="k">&quot;supplier&quot;</span>: <span className="s">&quot;TNB&quot;</span>{',\n  '}<span className="k">&quot;date&quot;</span>: <span className="s">&quot;2026-11-28&quot;</span>{',\n  '}<span className="k">&quot;account&quot;</span>: <span className="s">&quot;6100-02&quot;</span>{',\n  '}<span className="k">&quot;amount&quot;</span>: <span className="n">412.35</span>{',\n  '}<span className="k">&quot;check&quot;</span>: <span className="s">&quot;ok&quot;</span>{'\n}'}</div>
                </div>
                <div className="arrow" />
                <div className="node">
                  <div className="lbl"><i>3</i><L zh="同事批准" en="Staff approve" /></div>
                  <div className="mini">
                    <div className="row"><span><L zh="供应商" en="Supplier" /></span><span>TNB</span></div>
                    <div className="row"><span><L zh="科目" en="Account" /></span><span>Electricity</span></div>
                    <div className="row"><span><L zh="金额" en="Amount" /></span><span>RM 412.35</span></div>
                    <div className="btnmini">Approve</div>
                  </div>
                </div>
                <div className="arrow" />
                <div className="node">
                  <div className="lbl"><i>4</i><L zh="已进账" en="Posted" /></div>
                  <div className="posted">
                    <div><span className="tick">✓</span><b><L zh="Bill 已进账" en="Bill posted" /></b></div>
                    <div><span className="tick">✓</span><b><L zh="附上 PDF" en="PDF attached" /></b></div>
                    <div><span className="tick">✓</span><b><L zh="总数相符" en="Totals match" /></b></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="tile3 t-review">
            <div className="fig"><span>FIG 02 · REVIEW PAGE</span><b><L zh="由人决定" en="people decide" /></b></div>
            <h3><L zh="每一笔进账前都先检查" en="Every entry checked before it goes in" /></h3>
            <p><L zh="有疑问的会标出来。同事没按 Approve，什么都不会进账。" en="Doubtful items are marked. Nothing is posted until your staff press Approve." /></p>
            <div className="vis">
              <div className="screen">
                <div className="tb"><i /><i /><i /><span>review · supplier bills · Nov 2026</span></div>
                <div className="bar"><b>24 bills</b><span className="pill">22 OK</span><span className="pill w">2 check</span><span className="sp" /><span className="ap">Approve 22</span></div>
                <table className="rvt">
                  <thead><tr><th></th><th><L zh="供应商" en="Supplier" /></th><th className="hide"><L zh="日期" en="Date" /></th><th className="hide"><L zh="科目" en="Account" /></th><th className="num"><L zh="金额" en="Amount" /></th><th><L zh="状态" en="Status" /></th></tr></thead>
                  <tbody>
                    <tr><td><span className="cb on" /></td><td>Office rental</td><td className="hide">01 Nov</td><td className="code hide">6200-01</td><td className="num">3,200.00</td><td><span className="pill">OK</span></td></tr>
                    <tr><td><span className="cb on" /></td><td>TNB</td><td className="hide">28 Nov</td><td className="code hide">6100-02</td><td className="num">412.35</td><td><span className="pill">OK</span></td></tr>
                    <tr className="flag"><td><span className="cb" /></td><td>Kedai Alat Tulis</td><td className="hide">14 Nov</td><td className="code hide">?</td><td className="num">76.40</td><td><span className="pill w"><L zh="新供应商" en="New supplier" /></span></td></tr>
                    <tr><td><span className="cb on" /></td><td>Maxis Broadband</td><td className="hide">05 Nov</td><td className="code hide">6100-05</td><td className="num">189.00</td><td><span className="pill">OK</span></td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="tile3 t-check">
            <div className="fig"><span>FIG 03 · FINAL CHECK</span></div>
            <h3><L zh="总数对得上" en="Totals tied back" /></h3>
            <div className="vis">
              <div className="checks">
                <span className="big">0.00<small><L zh="与单据的差额" en="difference vs documents" /></small></span>
                <div><span><L zh="Bill 总数" en="Bills total" /></span><b>✓ <L zh="相符" en="match" /></b></div>
                <div><span><L zh="银行余额" en="Bank balance" /></span><b>✓ <L zh="相符" en="match" /></b></div>
                <div><span><L zh="重复单据" en="Duplicates" /></span><b>✓ <L zh="没有" en="none" /></b></div>
              </div>
            </div>
          </div>

          <div className="tile3 t-report">
            <div className="fig"><span>FIG 04 · MANAGEMENT REPORT</span></div>
            <h3><L zh="直接从你的账做月报" en="Monthly report from your books" /></h3>
            <p><L zh="直接从 AutoCount、Bukku 或 Xero 做出来。网页和 PDF。" en="Built straight from AutoCount, Bukku or Xero. Page and PDF." /></p>
            <div className="vis">
              <div className="dash">
                <div className="kpis">
                  <div className="kpi"><span><L zh="营业额" en="Revenue" /></span><b>RM 186k</b><em><L zh="比十月 +8%" en="+8% vs Oct" /></em></div>
                  <div className="kpi"><span><L zh="银行余额" en="Cash at bank" /></span><b>RM 242k</b></div>
                  <div className="kpi"><span><L zh="别人欠我们" en="Owed to us" /></span><b>RM 58k</b></div>
                </div>
                <div className="chart">
                  <div className="lg"><span><i style={{ background: '#111' }} /><L zh="营业额" en="Revenue" /></span><span><i style={{ background: '#FFC72C' }} /><L zh="成本" en="Costs" /></span></div>
                  <svg viewBox="0 0 300 92" width="100%" height="110" preserveAspectRatio="none" aria-label="Revenue and costs by month">
                    <g fill="#111"><rect x="14" y="40" width="16" height="44" rx="2" /><rect x="64" y="34" width="16" height="50" rx="2" /><rect x="114" y="38" width="16" height="46" rx="2" /><rect x="164" y="26" width="16" height="58" rx="2" /><rect x="214" y="22" width="16" height="62" rx="2" /><rect x="264" y="12" width="16" height="72" rx="2" /></g>
                    <g fill="#FFC72C"><rect x="32" y="52" width="16" height="32" rx="2" /><rect x="82" y="50" width="16" height="34" rx="2" /><rect x="132" y="48" width="16" height="36" rx="2" /><rect x="182" y="46" width="16" height="38" rx="2" /><rect x="232" y="44" width="16" height="40" rx="2" /><rect x="282" y="42" width="16" height="42" rx="2" /></g>
                    <line x1="8" y1="84.5" x2="300" y2="84.5" stroke="#e4e6ea" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          <div className="tile3 t-ask">
            <div className="fig"><span>FIG 05 · ASK YOUR BOOKS</span><b><L zh="只读" en="read only" /></b></div>
            <h3><L zh="用简单的话回答你的问题" en="Questions answered in plain words" /></h3>
            <p><L zh="问问题不会改动你的账。" en="Asking never changes your books." /></p>
            <div className="vis">
              <div className="chat">
                <div className="q"><L zh="谁欠我们超过 60 天？" en="Who still owes us more than 60 days?" /></div>
                <div className="ans">
                  <div className="tool"><b>●</b> reading sales invoices · Bukku</div>
                  <L zh="3 位客户，一共 RM 21,480。最久的已经 94 天。" en="3 customers, RM 21,480 in total. The oldest is 94 days." />
                  <table>
                    <tbody>
                      <tr><td>Syarikat Maju Jaya <span className="age">94d</span></td><td>RM 12,300</td></tr>
                      <tr><td>Hong Seng Trading <span className="age">71d</span></td><td>RM 6,180</td></tr>
                      <tr><td>Bina Teguh Sdn Bhd <span className="age">63d</span></td><td>RM 3,000</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
        <p className="sample"><L zh="// 示范资料，仅作说明。画面按照我们做的检查页面和报表。" en="// Sample data for illustration. Screens follow the review page and reports we build." /></p>
      </div>
    </section>
  )
}
