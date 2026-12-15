(() => {
    const root = document.querySelector('[data-wizard]');
    if (!root) return;

    const courses = [
        { id: 'c101', sisId: '22581---5132', name: 'Intro Stat Bus Dec', term: '202526FA', campus: 'UP', mode: 'H7', subject: 'STAT', catalog: '200', section: '01L', state: 'unpublished' },
        { id: 'c102', sisId: '22581---5133', name: 'Intro Stat Bus Dec', term: '202526FA', campus: 'UP', mode: 'H7', subject: 'STAT', catalog: '200', section: '02L', state: 'unpublished' },
        { id: 'c103', sisId: '22581---5134', name: 'Intro Stat Bus Dec', term: '202526FA', campus: 'UP', mode: 'H7', subject: 'STAT', catalog: '200', section: '03L', state: 'unpublished' },
        { id: 'c104', sisId: '22581---5135', name: 'Intro Stat Bus Dec', term: '202526FA', campus: 'UP', mode: 'H7', subject: 'STAT', catalog: '200', section: '04L', state: 'published' },
        { id: 'c113', sisId: '22581---6101', name: 'Calculus with Analytic Geometry', term: '202526FA', campus: 'UP', mode: 'H7', subject: 'MATH', catalog: '140', section: '001', state: 'unpublished' },
        { id: 'c114', sisId: '22581---6102', name: 'Calculus with Analytic Geometry', term: '202526FA', campus: 'UP', mode: 'H7', subject: 'MATH', catalog: '140', section: '002', state: 'unpublished' },
        { id: 'c116', sisId: '22611---6201', name: 'Introduction to Psychology', term: '202526SP', campus: 'UP', mode: 'H7', subject: 'PSYCH', catalog: '100', section: '001', state: 'unpublished' },
        { id: 'c117', sisId: '22611---6202', name: 'Introduction to Psychology', term: '202526SP', campus: 'WORLD', mode: 'WEB', subject: 'PSYCH', catalog: '100', section: 'W01', state: 'unpublished' },
        { id: 'c119', sisId: '22581---6301', name: 'Technical Writing', term: '202526FA', campus: 'UP', mode: 'WC', subject: 'ENGL', catalog: '202', section: '001', state: 'unpublished' },
        { id: 'c120', sisId: '22611---6302', name: 'Technical Writing', term: '202526SP', campus: 'WORLD', mode: 'WEB', subject: 'ENGL', catalog: '202', section: 'W01', state: 'published' },
        { id: 'c105', sisId: '22581---5136', name: 'Intro Stat Bus Dec', term: '202526FA', campus: 'UP', mode: 'H7', subject: 'STAT', catalog: '200', section: '05L', state: 'unpublished' },
        { id: 'c106', sisId: '22581---5137', name: 'Intro Stat Bus Dec', term: '202526FA', campus: 'UP', mode: 'H7', subject: 'STAT', catalog: '200', section: '06L', state: 'unpublished' },
        { id: 'c121', sisId: '22581---6103', name: 'Calculus with Analytic Geometry', term: '202526FA', campus: 'UP', mode: 'H7', subject: 'MATH', catalog: '140', section: '003', state: 'unpublished' },
        { id: 'c122', sisId: '22581---6104', name: 'Calculus with Analytic Geometry', term: '202526FA', campus: 'UP', mode: 'H7', subject: 'MATH', catalog: '140', section: '004', state: 'unpublished' },
        { id: 'c123', sisId: '22611---6203', name: 'Introduction to Psychology', term: '202526SP', campus: 'UP', mode: 'H7', subject: 'PSYCH', catalog: '100', section: '002', state: 'unpublished' },
        { id: 'c124', sisId: '22611---6204', name: 'Introduction to Psychology', term: '202526SP', campus: 'UP', mode: 'H7', subject: 'PSYCH', catalog: '100', section: '003', state: 'unpublished' },
        { id: 'c125', sisId: '22611---6205', name: 'Introduction to Psychology', term: '202526SP', campus: 'WORLD', mode: 'WEB', subject: 'PSYCH', catalog: '100', section: 'W02', state: 'unpublished' },
        { id: 'c126', sisId: '22581---6303', name: 'Technical Writing', term: '202526FA', campus: 'UP', mode: 'WC', subject: 'ENGL', catalog: '202', section: '002', state: 'unpublished' },
        { id: 'c127', sisId: '22581---6304', name: 'Technical Writing', term: '202526FA', campus: 'UP', mode: 'WC', subject: 'ENGL', catalog: '202', section: '003', state: 'unpublished' },
        { id: 'c128', sisId: '22581---6401', name: 'Principles of Biology', term: '202526FA', campus: 'UP', mode: 'H7', subject: 'BIOL', catalog: '110', section: '001', state: 'unpublished' },
        { id: 'c129', sisId: '22581---6402', name: 'Principles of Biology', term: '202526FA', campus: 'UP', mode: 'H7', subject: 'BIOL', catalog: '110', section: '002', state: 'unpublished' },
        { id: 'c130', sisId: '22581---6501', name: 'World History', term: '202526FA', campus: 'UP', mode: 'H7', subject: 'HIST', catalog: '101', section: '001', state: 'unpublished' },
        { id: 'c131', sisId: '22581---6502', name: 'World History', term: '202526FA', campus: 'UP', mode: 'H7', subject: 'HIST', catalog: '101', section: '002', state: 'unpublished' }
    ];
    const initialMerges = [
        { id: 'merge-1', sisId: 'MRG-BIO-110-JLEE', name: 'Intro Stat Bus Dec — Combined Sections', term: '202526FA', baseId: 'c101', sections: ['c101', 'c102'] },
        { id: 'merge-2', sisId: 'MRG-MATH-140-JLEE', name: 'Calculus with Analytic Geometry — Combined Sections', term: '202526FA', baseId: 'c113', sections: ['c113', 'c114', 'c121'] },
        { id: 'merge-3', sisId: 'MRG-PSYCH-100-JLEE', name: 'Introduction to Psychology — Combined Sections', term: '202526SP', baseId: 'c116', sections: ['c116', 'c117', 'c123'] },
        { id: 'merge-4', sisId: 'MRG-ENGL-202-JLEE', name: 'Technical Writing — Combined Sections', term: '202526FA', baseId: 'c119', sections: ['c119', 'c126'] }
    ];
    let merges;
    let currentStep = 0;
    let action = '';
    let selectedSections = [];
    let baseSearch = '';
    let mergedCourseSearch = '';
    let sectionSearch = '';

    const one = selector => root.querySelector(selector);
    const byId = id => courses.find(course => course.id === id);
    const mergeById = id => merges.find(merge => merge.id === id);
    const escapeHtml = value => String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
    const courseLabel = course => `${course.name}(${course.sisId}(${course.term})-${course.campus}-${course.mode}${course.subject}-${course.catalog}-${course.section})`;
    const matchesCourse = (course, query) => !query || [courseLabel(course), course.id, course.name, course.sisId, course.term, course.campus, course.mode, course.subject, course.catalog, course.section].join(' ').toLowerCase().includes(query.trim().toLowerCase());
    const matchesMerge = (merge, query) => !query || [merge.name, merge.id, merge.sisId, merge.term].join(' ').toLowerCase().includes(query.trim().toLowerCase());
    const currentMerge = () => mergeById(one('#merged-course input[name="merged-course"]:checked')?.value);
    const selectedTargetCourse = () => byId(one('#base-course input[name="base-course"]:checked')?.value);

    function setError(name, message = '') {
        one(`[data-error="${name}"]`).textContent = message;
    }

    function renderIndicators() {
        const path = action === 'unmerge' ? [0, 1, 3] : [0, 1, 2, 3];
        const currentPosition = path.indexOf(currentStep);
        root.querySelectorAll('[data-indicator]').forEach((indicator, index) => {
            const position = path.indexOf(index);
            indicator.hidden = position < 0;
            indicator.classList.toggle('is-current', index === currentStep);
            indicator.classList.toggle('is-complete', position >= 0 && position < currentPosition);
            if (index === currentStep) indicator.setAttribute('aria-current', 'step');
            else indicator.removeAttribute('aria-current');
            indicator.querySelector('strong').textContent = action === 'unmerge' && index === 3 ? 'Review unmerge' : indicator.dataset.label;
            const marker = indicator.querySelector('span');
            marker.textContent = position >= 0 && position < currentPosition ? '✓' : String(position + 1);
        });
    }

    function renderStep() {
        root.querySelectorAll('[data-step]').forEach((step, index) => {
            step.hidden = index !== currentStep || (action === 'unmerge' && index === 2);
            step.classList.toggle('is-active', index === currentStep);
            const path = action === 'unmerge' ? [0, 1, 3] : [0, 1, 2, 3];
            const position = path.indexOf(index);
            if (position >= 0) step.querySelector('[data-step-label]').textContent = `Step ${position + 1} of ${path.length}`;
        });
        one('[data-review-start-over]').hidden = currentStep !== 3;
        one('[data-action="back"]').hidden = currentStep === 0 || one('[data-completion]').hidden === false;
        one('[data-action="next"]').hidden = currentStep === 3;
        one('[data-action="confirm"]').hidden = currentStep !== 3 || one('[data-completion]').hidden === false;
        renderIndicators();
    }

    function populateTargets() {
        const assigned = new Set(merges.flatMap(merge => merge.sections));
        const baseList = one('#base-course');
        const baseValue = selectedTargetCourse()?.id || '';
        const eligibleBases = courses.filter(course => course.state === 'unpublished' && !assigned.has(course.id));
        const matchingBases = eligibleBases.filter(course => matchesCourse(course, baseSearch));
        const currentBase = eligibleBases.find(course => course.id === baseValue);
        if (currentBase && !matchingBases.includes(currentBase)) matchingBases.unshift(currentBase);
        one('[data-base-empty]').hidden = matchingBases.length > 0;
        one('[data-base-empty]').textContent = eligibleBases.length === 0
            ? 'No eligible base courses are available.'
            : 'No base courses match your search.';
        baseList.innerHTML = matchingBases.map(course => {
            return `<label class="course-choice ${course.id === baseValue ? 'is-selected' : ''}" data-base-choice>
                <input class="form-check-input" type="radio" name="base-course" value="${escapeHtml(course.id)}" ${course.id === baseValue ? 'checked' : ''}>
                <span class="course-choice-content"><strong>${escapeHtml(courseLabel(course))}</strong><small>${escapeHtml(course.name)} - ${escapeHtml(course.term)}</small></span>
            </label>`;
        }).join('');

        const mergeList = one('#merged-course');
        const mergeValue = currentMerge()?.id || '';
        const matchingMerges = merges.filter(merge => matchesMerge(merge, mergedCourseSearch));
        const selectedMerge = merges.find(merge => merge.id === mergeValue);
        if (selectedMerge && !matchingMerges.includes(selectedMerge)) matchingMerges.unshift(selectedMerge);
        one('[data-merged-empty]').hidden = matchingMerges.length > 0;
        one('[data-merged-empty]').textContent = merges.length === 0
            ? 'There are no merged courses to update.'
            : 'No merged courses match your search.';
        mergeList.innerHTML = matchingMerges.map(merge => `<label class="course-choice ${merge.id === mergeValue ? 'is-selected' : ''}" data-merged-choice>
            <input class="form-check-input" type="radio" name="merged-course" value="${escapeHtml(merge.id)}" ${merge.id === mergeValue ? 'checked' : ''}>
            <span class="course-choice-content"><strong>${escapeHtml(merge.name)}</strong><small>${escapeHtml(merge.term)}${merge.sisId ? ` · ${escapeHtml(merge.sisId)}` : ''}</small></span>
        </label>`).join('');
    }

    function renderTargetStep() {
        const isCreate = action === 'create';
        one('[data-create-name-field]').hidden = !isCreate;
        one('[data-base-field]').hidden = !isCreate;
        one('[data-merge-field]').hidden = isCreate;
        one('[data-target-heading]').textContent = isCreate ? 'Set up the new merged course' : action === 'unmerge' ? 'Choose a course to unmerge' : 'Choose the merged course';
        one('[data-target-intro]').textContent = isCreate
            ? 'Choose the unpublished course that will serve as the base, then give the merged course a name.'
            : action === 'add' ? 'Select the existing merged course that should receive additional sections.'
                : action === 'unmerge' ? 'Select the merged course to undo. Its sections will be restored to their original course shells.'
                    : 'Select the merged course you want to change.';
        populateTargets();
    }

    function availableSections() {
        const assigned = new Set(merges.flatMap(merge => merge.sections));
        if (action === 'remove') {
            const merge = currentMerge();
            return merge
                ? merge.sections.filter(id => id !== merge.baseId).map(byId).filter(course => course?.state === 'unpublished')
                : [];
        }
        const excluded = new Set(assigned);
        const base = action === 'create' ? selectedTargetCourse() : null;
        if (base) excluded.add(base.id);
        return courses.filter(course => course.state === 'unpublished' && !excluded.has(course.id));
    }

    function updateSectionCount(shownCount = one('[data-course-list]').querySelectorAll('[data-section-choice]').length) {
        const count = one('[data-section-count]');
        if (count) count.textContent = `${shownCount} shown · ${selectedSections.length} selected`;
    }

    function renderSections() {
        const isRemove = action === 'remove';
        one('[data-sections-heading]').textContent = isRemove ? 'Choose sections to remove' : action === 'add' ? 'Choose sections to add' : 'Choose sections to merge';
        one('[data-sections-intro]').textContent = isRemove
            ? 'The base course stays in place. Select the sections to remove from this merged course.'
            : 'Select one or more eligible unpublished sections.';
        one('[data-loss-warning]').hidden = isRemove;
        const available = availableSections();
        const filtered = available.filter(course => matchesCourse(course, sectionSearch));
        updateSectionCount(filtered.length);
        one('[data-course-list]').setAttribute('aria-label', isRemove ? 'Available sections to remove' : action === 'add' ? 'Available sections to add' : 'Available sections to merge');
        one('[data-empty]').hidden = filtered.length > 0;
        one('[data-empty]').textContent = available.length === 0
            ? 'No eligible sections are available for this selection.'
            : 'No sections match your search. Try another course name, SIS ID, semester, campus, or section.';
        one('[data-course-list]').innerHTML = filtered.map(course => {
            const checked = selectedSections.includes(course.id);
            return `<label class="course-choice ${checked ? 'is-selected' : ''}" data-section-choice>
                <input class="form-check-input" type="checkbox" name="section" value="${escapeHtml(course.id)}" ${checked ? 'checked' : ''}>
                <span class="course-choice-content"><strong>${escapeHtml(courseLabel(course))}</strong><small>${escapeHtml(course.name)} - ${escapeHtml(course.term)}</small></span>
            </label>`;
        }).join('');
    }

    function renderReview() {
        const tree = one('[data-course-tree]');
        let base;
        let children;
        let removing = new Set();
        let intro;

        if (action === 'create') {
            base = selectedTargetCourse();
            children = selectedSections.map(byId).filter(Boolean);
            intro = 'Confirm the base course and sections that will be grouped into the new merged course.';
        } else {
            const merge = currentMerge();
            base = merge ? byId(merge.baseId) : null;
            const ids = merge ? merge.sections.filter(id => id !== merge.baseId) : [];
            removing = action === 'remove' ? new Set(selectedSections) : new Set();
            children = [...ids.filter(id => !removing.has(id)), ...ids.filter(id => removing.has(id))].map(byId).filter(Boolean);
            intro = action === 'add'
                ? 'Review the existing base course, its current sections, and the new sections to be added.'
                : action === 'unmerge'
                    ? 'Review the base course and sections that will be restored to their original course shells.'
                    : 'Review which sections will remain and which selected sections will be removed.';
            if (action === 'add') children = [...children, ...selectedSections.map(byId).filter(Boolean)];
        }

        const isChanged = course => action === 'add'
            ? selectedSections.includes(course.id)
            : action === 'remove' ? removing.has(course.id) : true;
        children = [...children.filter(isChanged), ...children.filter(course => !isChanged(course))];

        one('[data-review-intro]').textContent = intro;
        one('[data-step="3"] h2').textContent = action === 'unmerge' ? 'Review unmerge' : 'Review your changes';
        one('.tree-panel').classList.toggle('is-create-review', action === 'create');
        one('.tree-panel').classList.toggle('is-existing-merge-review', action !== 'create');
        one('[data-create-relationship]').hidden = action !== 'create';
        one('[data-merge-content-warning]').hidden = action !== 'create' && action !== 'add';
        const newCourseName = one('#merge-name').value.trim();
        one('[data-tree-label]').textContent = action === 'create' ? 'Selected base course' : 'Merged course';
        one('[data-tree-root]').textContent = action === 'create' ? (base ? courseLabel(base) : '') : currentMerge()?.name || '';
        one('[data-tree-root-meta]').textContent = action === 'create'
            ? 'Content will be retained in the new merged course below.'
            : action === 'unmerge'
                ? `Base course to be restored: ${base ? courseLabel(base) : ''}`
                : `Base course: ${base ? courseLabel(base) : ''}`;
        const sectionTreeItems = children.length ? children.map(course => {
            const isRemoved = removing.has(course.id);
            const isBeingAdded = action === 'add' && selectedSections.includes(course.id);
            let description;
            let status;
            let statusClass;

            if (action === 'add') {
                description = isBeingAdded ? 'New section selected for this merged course' : 'Currently in this merged course';
                status = isBeingAdded ? 'Will be added' : 'Already in merged course';
                statusClass = isBeingAdded ? 'tree-status--added' : 'tree-status--existing';
            } else if (action === 'remove') {
                description = isRemoved ? 'Selected for removal' : 'Will stay in this merged course';
                status = isRemoved ? 'Will be removed' : 'Will remain';
                statusClass = isRemoved ? 'tree-status--removed' : 'tree-status--existing';
            } else if (action === 'unmerge') {
                description = 'Original section to be restored';
                status = 'Will be restored';
                statusClass = 'tree-status--restored';
            } else {
                description = 'Selected for the new merged course';
                status = 'Will be added';
                statusClass = 'tree-status--added';
            }

            return `<li class="${isRemoved ? 'is-removed' : ''}"><strong>${escapeHtml(courseLabel(course))}</strong><small>${description}</small><span class="tree-status ${statusClass}">${status}</span></li>`;
        }).join('') : `<li><strong>No additional sections</strong><small>${action === 'unmerge' ? 'The base course will be restored as a standalone course.' : action === 'create' ? 'No sections selected for the new merged course.' : 'The base course remains the root of this merged course.'}</small></li>`;
        tree.innerHTML = action === 'create'
            ? `<li class="is-new-course"><strong>${escapeHtml(newCourseName)}</strong><small>New merged course created from the selected base course.</small><span class="tree-status tree-status--new">New merged course</span><ul class="course-tree-children">${sectionTreeItems}</ul></li>`
            : sectionTreeItems;
        const sectionCount = action === 'unmerge' ? children.length : selectedSections.length;
        const sectionLabel = sectionCount === 1 ? 'section' : 'sections';
        one('[data-action="confirm"]').textContent = action === 'create'
            ? 'Create merged course'
            : action === 'add' ? `Add ${sectionLabel}`
                : action === 'remove' ? `Remove ${sectionLabel}`
                    : `Unmerge ${sectionLabel}`;
    }

    function validateCurrentStep() {
        if (currentStep === 0) {
            if (!action) { setError('action', 'Choose create, add, or remove to continue.'); return false; }
            setError('action');
            return true;
        }
        if (currentStep === 1) {
            if (action === 'create') {
                if (!one('#merge-name').value.trim()) { setError('target', 'Enter a name for the new merged course.'); return false; }
                if (!selectedTargetCourse()) { setError('target', 'Choose a base course.'); return false; }
            } else if (!currentMerge()) {
                setError('target', 'Choose a merged course.');
                return false;
            }
            setError('target');
            return true;
        }
        if (currentStep === 2) {
            if (!selectedSections.length) { setError('sections', 'Select at least one section to continue.'); return false; }
            setError('sections');
            return true;
        }
        return true;
    }

    function reset() {
        merges = JSON.parse(JSON.stringify(initialMerges));
        currentStep = 0;
        action = '';
        selectedSections = [];
        root.querySelectorAll('input[name="action"]').forEach(input => { input.checked = false; });
        one('#merge-name').value = '';
        one('#base-course-search').value = '';
        one('#merged-course-search').value = '';
        one('#section-search').value = '';
        baseSearch = '';
        mergedCourseSearch = '';
        sectionSearch = '';
        root.querySelectorAll('input[name="base-course"]').forEach(input => { input.checked = false; });
        root.querySelectorAll('input[name="merged-course"]').forEach(input => { input.checked = false; });
        one('[data-navigate-after-confirm]').checked = false;
        one('[data-completion]').hidden = true;
        one('[data-completion]').textContent = '';
        ['action', 'target', 'sections'].forEach(name => setError(name));
        one('[data-action="confirm"]').textContent = 'Confirm in prototype';
        one('[data-purpose-landing]').hidden = false;
        one('[data-purpose-status]').textContent = '';
        one('.stepper').hidden = true;
        one('.wizard-card').hidden = true;
        renderStep();
    }

    function confirmAction() {
        if (action === 'create') {
            const base = selectedTargetCourse();
            merges.push({ id: `merge-${Date.now()}`, sisId: `MRG-${base.sisId}-JLEE`, name: one('#merge-name').value.trim(), term: base.term, baseId: base.id, sections: [base.id, ...selectedSections] });
        } else if (action === 'unmerge') {
            const merge = currentMerge();
            merges = merges.filter(item => item.id !== merge.id);
        } else {
            const merge = currentMerge();
            if (action === 'add') {
                merge.sections.push(...selectedSections.filter(id => !merge.sections.includes(id)));
            } else {
                merge.sections = merge.sections.filter(id => !selectedSections.includes(id));
            }
        }
        const messages = {
            create: 'Merged course created in prototype mode. No Canvas changes were made.',
            add: 'Sections added in prototype mode. No Canvas changes were made.',
            remove: 'Sections removed in prototype mode. No Canvas changes were made.',
            unmerge: 'Merged course unmerged in prototype mode. Its sections are available again. No Canvas changes were made.'
        };
        one('[data-completion]').textContent = messages[action];
        one('[data-completion]').hidden = false;
        renderStep();
    }

    root.addEventListener('change', event => {
        if (event.target.name === 'action') {
            action = event.target.value;
            selectedSections = [];
            setError('action');
            renderTargetStep();
        }
        if (event.target.name === 'base-course') {
            selectedSections = [];
            root.querySelectorAll('[data-base-choice]').forEach(option => {
                option.classList.toggle('is-selected', option.querySelector('input').checked);
            });
        }
        if (event.target.name === 'merged-course') {
            selectedSections = [];
            root.querySelectorAll('[data-merged-choice]').forEach(option => {
                option.classList.toggle('is-selected', option.querySelector('input').checked);
            });
        }
        if (event.target.matches('input[name="section"]')) {
            if (event.target.checked && !selectedSections.includes(event.target.value)) selectedSections.push(event.target.value);
            if (!event.target.checked) selectedSections = selectedSections.filter(id => id !== event.target.value);
            event.target.closest('[data-section-choice]').classList.toggle('is-selected', event.target.checked);
            updateSectionCount();
            setError('sections');
        }
        if (currentStep === 2 && event.target.name === 'merged-course') renderSections();
    });

    root.addEventListener('input', event => {
        if (event.target.id === 'merge-name' && currentStep === 3) renderReview();
        if (event.target.id === 'base-course-search') {
            baseSearch = event.target.value;
            populateTargets();
        }
        if (event.target.id === 'merged-course-search') {
            mergedCourseSearch = event.target.value;
            populateTargets();
        }
        if (event.target.id === 'section-search') {
            sectionSearch = event.target.value;
            renderSections();
        }
    });

    root.addEventListener('click', event => {
        const button = event.target.closest('[data-action]');
        if (!button) return;
        if (button.dataset.action === 'start-over') { reset(); return; }
        if (button.dataset.action === 'continue-purpose') {
            one('[data-purpose-landing]').hidden = true;
            one('.stepper').hidden = false;
            one('.wizard-card').hidden = false;
            renderStep();
            one('.wizard-step:not([hidden]) h2').focus();
            return;
        }
        if (button.dataset.action === 'cancel-purpose') {
            one('[data-purpose-status]').textContent = 'Merge canceled. You may close this page.';
            return;
        }
        if (button.dataset.action === 'back') {
            if (action === 'unmerge' && currentStep === 3) currentStep = 1;
            else if (currentStep > 0) currentStep -= 1;
            setError('target');
            setError('sections');
            renderStep();
            return;
        }
        if (button.dataset.action === 'next') {
            if (!validateCurrentStep()) return;
            if (currentStep === 0) renderTargetStep();
            if (currentStep === 1 && action === 'unmerge') renderReview();
            else if (currentStep === 1) renderSections();
            if (currentStep === 2) renderReview();
            currentStep = currentStep === 1 && action === 'unmerge' ? 3 : currentStep + 1;
            renderStep();
            one('.wizard-step:not([hidden]) h2').focus();
            return;
        }
        if (button.dataset.action === 'confirm') confirmAction();
    });

    reset();
})();
