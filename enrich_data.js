import * as cheerio from 'cheerio';
import fs from 'fs';
import https from 'https';

const html = `
<table>
<thead>
<tr>
  <th>Combinator(s)</th>
  <th>w/ Result</th>
  <th>Stateful</th>
  <th>w/ Result</th>
  <th>Notes</th>
</tr>
</thead>
<tbody>
<tr><th colspan=5><a href="http://ekmett.github.io/lens/Control-Lens.html">Control.Lens (Getting)</a></th></tr>
<tr>
  <td rowspan=1>
      <a href="http://ekmett.github.io/lens/Control-Lens-Getter.html#v:view">
        <code>view</code></a>
      /
      <a href="http://ekmett.github.io/lens/Control-Lens-Getter.html#v:-94-.">
       <code>^.</code></a>
  </td>
  <td/>
  <td><a href="http://ekmett.github.io/lens/Control-Lens-Getter.html#v:use"><code>use</code></a>
  <td/>
  <td>View a single target, or fold multiple monoidal targets.
  </td>
</tr>
<tr>
  <td>
      <a href="http://ekmett.github.io/lens/Control-Lens-Getter.html#v:views"><code>views</code></a>
  </td>
  <td/>
  <td>
      <a href="http://ekmett.github.io/lens/Control-Lens-Getter.html#v:uses"><code>uses</code></a></td>
  <td/>
  <td>View/fold after applying a function. </td>
</tr>
<tr>
  <td>
     <a href="http://ekmett.github.io/lens/Control-Lens-Getter.html#v:to">
       <code>to</code></a>
  </td>
  <td/>
  <td>
  <td/>
  <td>
      Build a getter from a plain function.
  </td>
</tr>
<tr/> <!-- to make table coloring match first section -->
<tr><th colspan=5><a href="http://ekmett.github.io/lens/Control-Lens.html">Control.Lens (Setting)</a></th></tr>
<tr>
  <td>
      <a href="http://ekmett.github.io/lens/Control-Lens-Setter.html#v:set">
        <code>set</code></a>
      /
      <a href="http://ekmett.github.io/lens/Control-Lens-Setter.html#v:.-126-">
        <code>.~</code></a>
  </td>
  <td>
      <a href="http://ekmett.github.io/lens/Control-Lens-Setter.html#v:-60-.-126-">
        <code>&lt;.~</code></a>
  </td>
  <td>
      <a href="http://ekmett.github.io/lens/Control-Lens-Setter.html#v:assign">
        <code>assign</code></a>
      /
      <a href="http://ekmett.github.io/lens/Control-Lens-Setter.html#v:.-61-">
        <code>.=</code></a>
  </td>
  <td>
      <a href="http://ekmett.github.io/lens/Control-Lens-Setter.html#v:-60-.-61-">
        <code>&lt;.=</code></a>
  </td>
  <td>Replace target(s) with value.
      <a href="http://ekmett.github.io/lens/Control-Lens-Lens.html#v:-60--60-.-126-">
        <code> &lt;&lt;.~</code> </a> and
      <a href="http://ekmett.github.io/lens/Control-Lens-Lens.html#v:-60--60-.-61-">
        <code> &lt;&lt;.= </code></a>
      return the old value.
  </td>
</tr>
<tr>
  <td><a href="http://ekmett.github.io/lens/Control-Lens-Setter.html#v:over"><code>over</code></a> / <a href="http://ekmett.github.io/lens/Control-Lens-Setter.html#v:-37--126-"><code>%~</code></a></td>
  <td><a href="http://ekmett.github.io/lens/Control-Lens-Lens.html#v:-60--37--126-"><code>&lt;%~</code></td>
  <td><a href="http://ekmett.github.io/lens/Control-Lens-Setter.html#v:-37--61-"><code>%=</code></a></td>
  <td><a href="http://ekmett.github.io/lens/Control-Lens-Lens.html#v:-60--37--61-"><code>&lt;%=</code></td>
  <td>Replace target(s) by applying function.
      <a href="http://ekmett.github.io/lens/Control-Lens-Lens.html#v:-60--60--37--126-">
        <code>&lt;&lt;%~</code></a> and
      <a href="http://ekmett.github.io/lens/Control-Lens-Lens.html#v:-60--60--37--61-">
        <code>&lt;&lt;%=</code></a>
      return the old value
  </td>
</tr>
<tr>
  <td>
      <a href="http://ekmett.github.io/lens/Control-Lens-Setter.html#v:setting">
        <code>setting</code></a>
      ,
      <a href="http://ekmett.github.io/lens/Data-Data-Lens.html#v:upon">
        <code>upon</code></a>
  </td>
  <td>
  </td>
  <td>
  </td>
  <td>
  </td>
  <td>Build a setter from a map-like function.
  </td>
</tr>
<tr>
  <td>
      <code>id</code> /
      <a href="http://ekmett.github.io/lens/Control-Lens-Lens.html#v:-37--37--126-"><code>%%~</code></a> /
      <a href="http://ekmett.github.io/lens/Control-Lens-Traversal.html#v:traverseOf">
        <code> traverseOf </code></a>
      </td>
  <td/><td>
      <a href="http://ekmett.github.io/lens/Control-Lens-Lens.html#v:-37--37--61-">
        <code>%%=</code></a>
  </td><td/>
  <td>Update target(s) with an Applicative or auxiliary result.<br/>
  </td>
</tr>
<tr/> <!-- to make table coloring match first section -->
<tr><th colspan=5>
    <a href="http://ekmett.github.io/lens/Control-Lens-Fold.html">Control.Lens.Fold</a>
    /     <a href="http://ekmett.github.io/lens/Control-Lens-Prism.html">Control.Lens.Prism</a>
</th></tr>

<tr>
  <td>
      <a href="http://ekmett.github.io/lens/Control-Lens-Prism.html#v:review">
        <code>review</code></a>
      /
      <a href="https://hackage.haskell.org/package/lens-4.16/docs/Control-Lens-Operators.html#v:-35-">
        <code>#</code></a>
  </td>
  <td/>
  <td><a href="https://hackage.haskell.org/package/lens-4.16/docs/Control-Lens-Review.html#v:reuse">
        <code>reuse</code></a></td>
  <td/>
  <td>
       Choose a branch of a sum type
  </td>
</tr>
<tr>
  <td>
      <a href="http://ekmett.github.io/lens/Control-Lens-Fold.html#v:preview">
        <code>preview</code></a>  /
      <a href="http://ekmett.github.io/lens/Control-Lens-Fold.html#v:-94--63-">
        <code>^?</code></a> /
      <a href="http://ekmett.github.io/lens/Control-Lens-Fold.html#v:firstOf">
        <code>firstOf</code></a>
  </td>
  <td/>
  <td>
      <a href="https://hackage.haskell.org/package/lens-4.16/docs/Control-Lens-Fold.html#v:preuse">
        <code>preuse</code></a></td>
  <td/>
  <td>
       Get the first target or Nothing if there are no targets.
  </td>
</tr>
<tr>
  <td>
      <a href="http://ekmett.github.io/lens/Control-Lens-Prism.html#v:previews">
        <code>previews</code></a>
  </td>
  <td/>
  <td>
      <a href="https://hackage.haskell.org/package/lens-4.16/docs/Control-Lens-Fold.html#v:preuses">
        <code>preuses</code></a></td>
  <td/>
  <td>
       preview after applying a function
  </td>
</tr>
<tr>
  <td><a href="http://ekmett.github.io/lens/Control-Lens-Fold.html#v:toListOf"><code>toListOf</code></a> / <a href="http://ekmett.github.io/lens/Control-Lens-Fold.html#v:-94-.."><code>^..</code></a></td>
  <td/><td/><td/>
  <td>
    Return a list of the target(s)
  </td>
</tr>
<tr>
  <td><a href="http://ekmett.github.io/lens/Control-Lens-Fold.html#v:itoListOf"><code>itoListOf</code></a> / <a href="http://ekmett.github.io/lens/Control-Lens-Fold.html#v:-94--64-.."><code>^@..</code></a></td>
  <td/><td/><td/>
  <td>
    Return a list of (index,target) pairs.
  </td>
</tr>

<tr><th colspan=5><a href="http://ekmett.github.io/lens/Control-Lens.html">Control.Lens (Getting Indexed)</a></th></tr>

<tr>
  <td>
    <a href="http://ekmett.github.io/lens/Control-Lens-Getter.html#v:iview"><code>iview</code></a> /
    <a href="http://ekmett.github.io/lens/Control-Lens-Getter.html#v:-94--64-."><code>^@.</code></a>
  </td>
  <td>

  </td>
  <td> <a href="http://ekmett.github.io/lens/Control-Lens-Getter.html#v:iuse"><code>iuse</code></a>
  </td>

  <td>
  </td>
  <td>
    View the index and value of an IndexedGetter or IndexedLens.
    </p>
</td>
</tr>

<tr>
  <td>
    <a href="http://ekmett.github.io/lens/Control-Lens-Getter.html#v:iviews">
      <code>iviews</code></a>
  </td>
  <td>

  </td>
  <td><a href="http://ekmett.github.io/lens/Control-Lens-Getter.html#v:iuses"><code>iuses</code></a>
  </td>

  <td>
  </td>
  <td>    View a function of the index and value of an IndexedGetter into the current environment.
</td>
</tr>

<tr><th colspan=5><a href="http://ekmett.github.io/lens/Control-Lens.html">Control.Lens (Setting Indexed)</a></th></tr>


<tr>
  <td>
    <a href="http://ekmett.github.io/lens/Control-Lens-Setter.html#v:iset"><code>iset</code></a> /
    <a href="http://ekmett.github.io/lens/Control-Lens-Setter.html#v:.-64--126-"><code>.@~</code></a>
  </td>
  <td>

  </td>
  <td>
    <a href="http://ekmett.github.io/lens/Control-Lens-Setter.html#v:.-64--61-"><code>.@=</code></a>
  </td>
  <td>

  </td>
  <td>Set target(s) with access to the index.</td>
</tr>

<tr>
  <td>
    <a href="http://ekmett.github.io/lens/Control-Lens-Setter.html#v:iover">
      <code>iover</code></a> /
    <a href="http://ekmett.github.io/lens/Control-Lens-Operators.html#v:-37--64--126-">
      <code>%@~</code></a>
  </td>
  <td>
    <a href="http://ekmett.github.io/lens/Control-Lens-Operators.html#v:-60--37--64--126-">
      <code>&lt;%@~</code>
  </td>
  <td>
    <a href="http://ekmett.github.io/lens/Control-Lens-Operators.html#v:-37--64--61-">
      <code>%@=</code></a>
  </td>
  <td>
    <a href="http://ekmett.github.io/lens/Control-Lens-Operators.html#v:-60--37--64--61-">
      <code>&lt;%@=</code>
  </td>
  <td>Update target(s) with access to the index.</td>
</tr>
<tr>
  <td>
    <a href="http://ekmett.github.io/lens/Control-Lens-Indexed.html#v:withIndex">
      <code>withIndex</code></a>,
    <a href="http://ekmett.github.io/lens/Control-Lens-IndexedTraversal.html#v:itraverseOf">
      <code>itraverseOf</code></a>,
    <a href="http://ekmett.github.io/lens/Control-Lens-Operators.html#v:-37--37--64--126-">
      <code>%%@~</code></a>
  </td>
  <td/>
  <td>
    <a href="http://ekmett.github.io/lens/Control-Lens-Operators.html#v:-37--37--64--61-">
      <code>%%@=</code></a></td>
  <td/>
  <td>
      Update target(s) with an <code>Applicative</code> or auxiliary result with access to the index.
  </td>
</tr>
<tr><th colspan=5><a href="http://ekmett.github.io/lens/Control-Lens.html">Control.Lens (math)</a></th></tr>
<tr>
  <td><a href="http://ekmett.github.io/lens/Control-Lens-Setter.html#v:-43--126-"><code>+~</code></a></td>
  <td><a href="http://ekmett.github.io/lens/Control-Lens-Lens.html#v:-60--43--126-"><code>&lt;+~</code></td>
  <td><a href="http://ekmett.github.io/lens/Control-Lens-Setter.html#v:-43--61-"><code>+=</code></a></td>
  <td><a href="http://ekmett.github.io/lens/Control-Lens-Lens.html#v:-60--43--61-"><code>&lt;+=</code></td>
  <td>Add to target(s)</td>
</tr
<tr>
  <td><a href="http://ekmett.github.io/lens/Control-Lens-Setter.html#v:-45--126-"><code>-~</code></a></td>
  <td><a href="http://ekmett.github.io/lens/Control-Lens-Lens.html#v:-60--45--126-"><code>&lt;-~</code></td>
  <td><a href="http://ekmett.github.io/lens/Control-Lens-Setter.html#v:-45--61-"><code>-=</code></a></td>
  <td><a href="http://ekmett.github.io/lens/Control-Lens-Lens.html#v:-60--45--61-"><code>&lt;-=</code></td>
  <td>Subtract from target(s)</td>
</tr>
<tr>
  <td><a href="http://ekmett.github.io/lens/Control-Lens-Setter.html#v:-42--126-"><code>*~</code></a></td>
  <td><a href="http://ekmett.github.io/lens/Control-Lens-Lens.html#v:-60--42--126-"><code>&lt;*~</code></td>
  <td><a href="http://ekmett.github.io/lens/Control-Lens-Setter.html#v:-42--61-"><code>*=</code></a></td>
  <td><a href="http://ekmett.github.io/lens/Control-Lens-Lens.html#v:-60--42--61-"><code>&lt;*=</code></td>
  <td>Multiply target(s)</td>
</tr>
<tr>
  <td><a href="http://ekmett.github.io/lens/Control-Lens-Setter.html#v:-47--47--126-"><code>//~</code></a></td>
  <td><a href="http://ekmett.github.io/lens/Control-Lens-Lens.html#v:-60--47--47--126-"><code>&lt;//~</code></td>
  <td><a href="http://ekmett.github.io/lens/Control-Lens-Setter.html#v:-47--47--61-"><code>//=</code></a></td>
  <td><a href="http://ekmett.github.io/lens/Control-Lens-Lens.html#v:-60--47--47--61-"><code>&lt;//=</code></td>
  <td>Divide target(s)</td>
</tr>
<tr>
  <td><a href="http://ekmett.github.io/lens/Control-Lens-Setter.html#v:-94--126-"><code>^~</code></a></td>
  <td><a href="http://ekmett.github.io/lens/Control-Lens-Lens.html#v:-60--94--126-"><code>&lt;^~</code></td>
  <td><a href="http://ekmett.github.io/lens/Control-Lens-Setter.html#v:-94--61-"><code>^=</code></a></td>
  <td><a href="http://ekmett.github.io/lens/Control-Lens-Lens.html#v:-60--94--61-"><code>&lt;^=</code></td>
  <td>Raise target(s) to a non-negative <code>Integral</code> power</td>
</tr>
<tr>
  <td><a href="http://ekmett.github.io/lens/Control-Lens-Setter.html#v:-94--94--126-"><code>^^~</code></a></td>
  <td><a href="http://ekmett.github.io/lens/Control-Lens-Lens.html#v:-60--94--94--126-"><code>&lt;^^~</code></td>
  <td><a href="http://ekmett.github.io/lens/Control-Lens-Setter.html#v:-94--94--61-"><code>^^=</code></a></td>
  <td><a href="http://ekmett.github.io/lens/Control-Lens-Lens.html#v:-60--94--94--61-"><code>&lt;^^=</code></td>
  <td>Raise target(s) to an <code>Integral</code> power</td>
</tr>
<tr>
  <td><a href="http://ekmett.github.io/lens/Control-Lens-Setter.html#v:-42--42--126-"><code>**~</code></a></td>
  <td><a href="http://ekmett.github.io/lens/Control-Lens-Lens.html#v:-60--42--42--126-"><code>&lt;**~</code></td>
  <td><a href="http://ekmett.github.io/lens/Control-Lens-Setter.html#v:-42--42--61-"><code>**=</code></a></td>
  <td><a href="http://ekmett.github.io/lens/Control-Lens-Lens.html#v:-60--42--42--61-"><code>&lt;**=</code></td>
  <td>Raise target(s) to an arbitrary power</td>
</tr>
<tr><th colspan=5><a href="http://ekmett.github.io/lens/Control-Lens.html">Control.Lens (logic)</a></th></tr>
<tr>
  <td><a href="http://ekmett.github.io/lens/Control-Lens-Setter.html#v:-124--124--126-"><code>||~</code></a></td>
  <td><a href="http://ekmett.github.io/lens/Control-Lens-Lens.html#v:-60--124--124--126-"><code>&lt;||~</code></td>
  <td><a href="http://ekmett.github.io/lens/Control-Lens-Setter.html#v:-124--124--61-"><code>||=</code></a></td>
  <td><a href="http://ekmett.github.io/lens/Control-Lens-Lens.html#v:-60--124--124--61-"><code>&lt;||=</code></td>
  <td>Logically or target(s)</td>
</tr>
<tr>
  <td><a href="http://ekmett.github.io/lens/Control-Lens-Setter.html#v:-38--38--126-"><code>&amp;&amp;~</code></a></td>
  <td><a href="http://ekmett.github.io/lens/Control-Lens-Lens.html#v:-60--38--38--126-"><code>&lt;&amp;&amp;~</code></td>
  <td><a href="http://ekmett.github.io/lens/Control-Lens-Setter.html#v:-38--38--61-"><code>&amp;&amp;=</code></a></td>
  <td><a href="http://ekmett.github.io/lens/Control-Lens-Lens.html#v:-60--38--38--61-"><code>&lt;&amp;&amp;=</code></td>
  <td>Logically and target(s)</td>
</tr>
<tr>
  <td><a href="http://ekmett.github.io/lens/Control-Lens-Setter.html#v:-60--62--126-"><code>&lt;&gt;~</code></a></td>
  <td><a href="http://ekmett.github.io/lens/Control-Lens-Lens.html#v:-60--60--62--126-"><code>&lt;&lt;&gt;~</code></td>
  <td><a href="http://ekmett.github.io/lens/Control-Lens-Setter.html#v:-60--62--61-"><code>&lt;&gt;=</code></a></td>
  <td><a href="http://ekmett.github.io/lens/Control-Lens-Lens.html#v:-60--60--62--61-"><code>&lt;&lt;&gt;=</code></td>
  <td><code>mappend</code> to the target monoidal value(s)</td>
</tr>



<tr><th colspan=5><a href="http://ekmett.github.io/lens/Data-Bits-Lens.html">Data.Bits.Lens</a></th></tr>
<tr>
  <td><a href="http://ekmett.github.io/lens/Data-Bits-Lens.html#v:-124--126-"><code>.|.~</code></a></td>
  <td><a href="http://ekmett.github.io/lens/Data-Bits-Lens.html#v:-60--124--126-"><code>&lt;.|.~</code></td>
  <td><a href="http://ekmett.github.io/lens/Data-Bits-Lens.html#v:-124--61-"><code>.|.=</code></a></td>
  <td><a href="http://ekmett.github.io/lens/Data-Bits-Lens.html#v:-60--124--61-"><code>&lt;.|.=</code></td>
  <td>Bitwise or target(s)</td>
</tr>
<tr>
  <td><a href="http://ekmett.github.io/lens/Data-Bits-Lens.html#v:-38--126-"><code>.&amp;.~</code></a></td>
  <td><a href="http://ekmett.github.io/lens/Data-Bits-Lens.html#v:-60--38--126-"><code>&lt;.&amp;.~</code></td>
  <td><a href="http://ekmett.github.io/lens/Data-Bits-Lens.html#v:-38--61-"><code>.&amp;.=</code></a></td>
  <td><a href="http://ekmett.github.io/lens/Data-Bits-Lens.html#v:-60--38--61-"><code>&lt;.&amp;.=</code></td>
  <td>Bitwise and target(s)</td>
</tr>
<tr><th colspan=5><a href="http://ekmett.github.io/lens/System-FilePath-Lens.html">System.FilePath.Lens</a></th></tr>
<tr>
  <td><a href="http://ekmett.github.io/lens/System-FilePath-Lens.html#v:-60--47--62--126-"><code>&lt;/&gt;~</code></a></td>
  <td><a href="http://ekmett.github.io/lens/System-FilePath-Lens.html#v:-60--60--47--62--126-"><code>&lt;&lt;/&gt;~</code></td>
  <td><a href="http://ekmett.github.io/lens/System-FilePath-Lens.html#v:-60--47--62--61-"><code>&lt;/&gt;=</code></a></td>
  <td><a href="http://ekmett.github.io/lens/System-FilePath-Lens.html#v:-60--60--47--62--61-"><code>&lt;&lt;/&gt;=</code></td>
  <td>Append a relative path to a <code>FilePath</code></td>
</tr>
<tr>
  <td><a href="http://ekmett.github.io/lens/System-FilePath-Lens.html#v:-60-.-62--126-"><code>&lt;.&gt;~</code></a></td>
  <td><a href="http://ekmett.github.io/lens/System-FilePath-Lens.html#v:-60--60-.-62--126-"><code>&lt;&lt;.&gt;~</code></td>
  <td><a href="http://ekmett.github.io/lens/System-FilePath-Lens.html#v:-60-.-62--61-"><code>&lt;.&gt;=</code></a></td>
  <td><a href="http://ekmett.github.io/lens/System-FilePath-Lens.html#v:-60--60-.-62--61-"><code>&lt;&lt;.&gt;=</code></td>
  <td>Append a file extension to a <code>FilePath</code></td>
</tr>
</tbody>
</table>
`;

const $ = cheerio.load(html);

const sections = [];
let currentSection = null;

$('tr').each((i, el) => {
  const th = $(el).find('th');
  if (th.length > 0 && th.attr('colspan') === '5') {
    const a = th.find('a');
    currentSection = {
      sectionName: a.text().trim(),
      url: a.attr('href'),
      operators: []
    };
    sections.push(currentSection);
  } else if (currentSection && $(el).find('td').length >= 4) {
    const tds = $(el).find('td');
    
    const extractOps = (td) => {
      const ops = [];
      $(td).contents().each((_, node) => {
        if (node.type === 'tag' && node.name === 'a') {
          ops.push({
            name: $(node).text().trim(),
            url: $(node).attr('href')
          });
        } else if (node.type === 'tag' && node.name === 'code') {
          // If it's just code without a link
          if ($(node).parent()[0].name !== 'a') {
            ops.push({
              name: $(node).text().trim(),
              url: null
            });
          }
        }
      });
      return ops;
    };

    const combinators = extractOps(tds[0]);
    const combinatorsWithResult = extractOps(tds[1]);
    const stateful = extractOps(tds[2]);
    const statefulWithResult = extractOps(tds[3]);
    let notes = $(tds[4]).text().trim();
    
    // Also extract links from notes
    const noteLinks = [];
    $(tds[4]).find('a').each((_, a) => {
      noteLinks.push({
        name: $(a).text().trim(),
        url: $(a).attr('href')
      });
    });

    if (combinators.length || stateful.length) {
      currentSection.operators.push({
        combinators,
        combinatorsWithResult,
        stateful,
        statefulWithResult,
        notes,
        noteLinks
      });
    }
  }
});

// Now we have the structure. Let's fetch the types.
// To avoid overwhelming the server, we'll fetch sequentially or in small batches.
// Actually, many operators share the same page (e.g. Control-Lens-Getter.html).
// We can group by page URL to fetch each page only once.

const pageUrls = new Set();
const allOps = [];

sections.forEach(s => {
  s.operators.forEach(opGroup => {
    ['combinators', 'combinatorsWithResult', 'stateful', 'statefulWithResult', 'noteLinks'].forEach(key => {
      opGroup[key].forEach(op => {
        if (op.url) {
          const pageUrl = op.url.split('#')[0];
          pageUrls.add(pageUrl);
          allOps.push(op);
        }
      });
    });
  });
});

console.log(`Need to fetch ${pageUrls.size} pages...`);

const fetchPage = (url) => new Promise((resolve, reject) => {
  https.get(url, (res) => {
    if (res.statusCode >= 300 && res.statusCode < 400) {
      return fetchPage(res.headers.location).then(resolve).catch(reject);
    }
    let data = '';
    res.on('data', (chunk) => data += chunk);
    res.on('end', () => resolve(data));
  }).on('error', reject);
});

async function run() {
  const pageCache = {};
  for (const url of pageUrls) {
    console.log('Fetching', url);
    try {
      const html = await fetchPage(url);
      pageCache[url] = cheerio.load(html);
    } catch (e) {
      console.error('Failed to fetch', url, e);
    }
  }

  // Now extract types
  allOps.forEach(op => {
    if (!op.url) return;
    const [pageUrl, anchor] = op.url.split('#');
    const $page = pageCache[pageUrl];
    if ($page && anchor) {
      // In Haddock, the signature is usually in <p class="src"> with id=anchor
      // e.g. <p class="src"><a id="v:view" class="def">view</a> :: ...</p>
      // Or <div class="top"><p class="src"><a id="v:view">...</a></p></div>
      const anchorEl = $page(`#${anchor.replace(/:/g, '\\\\:')}`);
      if (anchorEl.length) {
        const srcP = anchorEl.closest('.src');
        if (srcP.length) {
          let typeText = srcP.text().replace(/\\s+/g, ' ').trim();
          // Remove the "Source" or "#" links at the end
          typeText = typeText.replace(/ Source$/, '').replace(/ #$/, '');
          op.typeSignature = typeText;
        }
      }
    }
  });

  fs.writeFileSync('src/data.ts', 'export const lensData = ' + JSON.stringify({ sections }, null, 2) + ';\\n');
  console.log('Done writing data.ts');
}

run();
