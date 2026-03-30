# Granada Tourism Research - QA Action Plan

## 🚨 PRIORITY 1: Critical Issues (Immediate)

### 1.1 Remove Content Duplicates
**Location**: `10-enrichment/`
**Issue**: Multiple duplicate files breaking structure
- [ ] Remove `01-frases-espanhol-turistas.md` (duplicate of `07-faq-situacoes-reais/03-frases-uteis-espanhol.md`)
- [ ] Consolidate street art content (2 duplicate files)
- [ ] Merge photography guides (2 versions exist)
- [ ] Renumber remaining files sequentially (01, 02, 03, 04...)

### 1.2 Fix Directory Structure
**Location**: `10-enrichment/`
**Issue**: Missing overview file + numbering conflicts
- [ ] Create `00-overview.md` for enrichment section
- [ ] Fix 4 files all numbered as "01-"
- [ ] Ensure consistent numbering scheme

### 1.3 Update Outdated Information
**Location**: Multiple files
**Issue**: 2025 data claimed as "verified 2026"
- [ ] Update all pricing with March 2026 verification
- [ ] Add clear "Last verified: [date]" to all practical info
- [ ] Verify Michelin star claims (Faralá restaurant)

## 🎯 PRIORITY 2: High-Impact Improvements (Next Phase)

### 2.1 Add Accessibility Information
**Location**: Multiple sections
**Issue**: Missing comprehensive accessibility details
- [ ] Enhance `08-perfis-viajante/08-acessibilidade.md` with:
  - Wheelchair routes to Alhambra
  - Accessible transport options
  - Barrier-free viewpoints
  - Accessible restaurant list

### 2.2 Implement Cross-Referencing
**Location**: All sections
**Issue**: No internal linking between related content
- [ ] Add "See Also" sections to connect related topics
- [ ] Link Flamenco (culture) ↔ Venues (nightlife) ↔ Calendar (timing)
- [ ] Connect Alhambra (monuments) ↔ Albaicín (neighborhoods) ↔ Photography (enrichment)

### 2.3 Standardize Language
**Location**: Multiple files
**Issue**: Missing Portuguese accents throughout
- [ ] Fix "História" → "História", "única" → "única", etc.
- [ ] Standardize PT-PT consistently

## 📚 PRIORITY 3: Quality Enhancement (Future)

### 3.1 Improve Source Quality
**Issue**: Over-reliance on tourism websites + Wikipedia
- [ ] Add academic sources (JSTOR, university publications)
- [ ] Include Spanish-language local sources
- [ ] Implement source rating system (Primary/Secondary, Official/Unofficial)

### 3.2 Add Missing Practical Info
**Issue**: Gaps in actionable information
- [ ] Complete bus line table in transport section
- [ ] Add contact info for all recommended hotels
- [x] Provide exact GPS coordinates (remove "approx.")

### 3.3 Enhance Safety Information
**Issue**: Limited safety guidance
- [ ] Add comprehensive safety section for photographers
- [ ] Provide heat mitigation strategies for summer (45°C warnings)
- [ ] Include night safety advice for solo travelers

## 📊 Success Metrics

### Before QA:
- 99 files, some with structural issues
- Information gaps and inconsistencies
- Limited cross-referencing

### After QA:
- [ ] Zero duplicate content
- [ ] 100% current pricing (March 2026 verified)
- [ ] Comprehensive accessibility coverage
- [ ] 50+ internal cross-references
- [ ] Standardized PT-PT language
- [ ] Balanced source portfolio (tourism + academic + official)

## Timeline Estimate
- **Phase 1 (Critical)**: 3-4 hours
- **Phase 2 (High-Impact)**: 1-2 days
- **Phase 3 (Enhancement)**: 1 week

## Validation Process
After each phase:
1. Run content audit script
2. Check for remaining duplicates
3. Verify all pricing has 2026 timestamps
4. Test cross-reference navigation
5. Accessibility review by external validator