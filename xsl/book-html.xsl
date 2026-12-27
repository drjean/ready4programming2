<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:import href="./core/pretext-html.xsl"/>

  <!-- Keep PreTeXt's title page and unnumbered acknowledgment. List the
       acknowledgment itself in the sidebar, contents page and compact TOC. -->
  <xsl:template match="frontmatter" mode="toc-item">
    <xsl:apply-templates select="acknowledgement|preface" mode="toc-item"/>
  </xsl:template>
  <xsl:template match="frontmatter" mode="summary-nav">
    <xsl:apply-templates select="acknowledgement|preface" mode="summary-nav"/>
  </xsl:template>
  <xsl:template match="frontmatter" mode="toc-item-list">
    <xsl:apply-templates select="acknowledgement|preface" mode="toc-item-list"/>
  </xsl:template>

  <!-- The printed cases and the grader share the same input/output data. -->
  <xsl:template match="exercise[program/tests/iotest]/statement">
    <xsl:apply-imports/>
    <div class="sample-runs">
      <span>Try each input separately. Each arrow points to the expected output.</span>
      <xsl:for-each select="../program/tests/iotest">
        <span><code><xsl:value-of select="input"/></code> → <code><xsl:value-of select="output"/></code></span>
      </xsl:for-each>
    </div>
  </xsl:template>

  <!-- Keep a single graded Java editor. The final check reuses each C++
       starter from the readiness check. Studios have their own C++ starter. -->
  <xsl:template match="exercise[program/@language='java']" mode="runestone-to-interactive">
    <xsl:variable name="match-id" select="concat('ready-', substring-after(@label, 'final-'))"/>
    <xsl:variable name="cpp" select="following-sibling::*[1][self::program[@language='cpp']] | $document-root//exercise[@label=$match-id]/program"/>
    <xsl:choose>
      <xsl:when test="$cpp">
        <xsl:if test="not($b-host-runestone)"><xsl:apply-templates select="statement"/></xsl:if>
        <div class="studio-pair">
          <div>
            <strong>Java</strong>
            <xsl:choose>
              <xsl:when test="$b-host-runestone"><xsl:apply-imports/></xsl:when>
              <xsl:otherwise><xsl:apply-templates select="program" mode="code-inclusion"/></xsl:otherwise>
            </xsl:choose>
          </div>
          <div>
            <strong>C++</strong>
            <xsl:apply-templates select="$cpp" mode="code-inclusion"/>
          </div>
        </div>
      </xsl:when>
      <xsl:otherwise><xsl:apply-imports/></xsl:otherwise>
    </xsl:choose>
  </xsl:template>
  <xsl:template match="section/program[@language='cpp'][preceding-sibling::*[1][self::exercise[program/@language='java']]]"/>

  <!-- A puzzle's C++ excerpt is a check on the student's reasoning.
       Keep it closed until the reader chooses to compare solutions. -->
  <xsl:template match="exercise[(areas/@language='java' or (blocks and @language='java')) and following-sibling::*[1][self::pre]]" mode="runestone-to-interactive">
    <div class="puzzle-pair">
      <div><strong>Java</strong><xsl:apply-imports/></div>
      <details>
        <summary>Compare with C++</summary>
        <pre><code class="language-cpp"><xsl:apply-templates select="following-sibling::*[1]" mode="interior"/></code></pre>
      </details>
    </div>
  </xsl:template>
  <xsl:template match="section/pre[preceding-sibling::*[1][self::exercise[areas/@language='java' or (blocks and @language='java')]]]"/>
</xsl:stylesheet>
