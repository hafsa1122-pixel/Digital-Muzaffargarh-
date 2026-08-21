/**
 * DIGITAL MUZAFFARGARH - QUANTUM ENGINE GATEWAY CONTROLLER
 * Core Application Framework & State Management Routing Engine
 */

// Global state monitor variables management block
const MZG_PORTAL_STATE = {
    isAuthenticated: false,
    activeTerminalNode: 'home',
    clientTelemetryActive: true,
    userInjectedSkillsMatrix: [],
    activeSessionIdentityToken: null
};

// Main DOM Content Loading Handshake Core Event Hook
document.addEventListener('DOMContentLoaded', () => {
    console.log("Initializing Digital Muzaffargarh Distributed Security Architecture Pipeline...");
    initializeCoreDomEventBindings();
    startAutomatedTelemetryStreamingLoop();
});
// Central Cache Architecture mapping function layer
function getPortalNodeReference(elementId) {
    const nodeRef = document.getElementById(elementId);
    if (!nodeRef) {
        console.warn(`System Registry Error: Unable to locate target interface node tracking reference [${elementId}].`);
    }
    return nodeRef;
}

// Global Core UI elements synchronization matrix bind layer
function initializeCoreDomEventBindings() {
    // Security interface bindings routing rules
    const authGatekeeperForm = getPortalNodeReference('gatekeeperForm');
    if (authGatekeeperForm) {
        authGatekeeperForm.addEventListener('submit', executeSecurityGatewayAuthenticationPipeline);
    }
    // Global form popup window visibility trigger actions
    const openApplyButton = getPortalNodeReference('openApplyBtn');
    const heroApplyButton = getPortalNodeReference('heroApplyBtn');
    const closeFormModalButton = getPortalNodeReference('closeModalBtn');

    if (openApplyButton) openApplyButton.addEventListener('click', () => dispatchModalVisibilityState(true));
    if (heroApplyButton) heroApplyButton.addEventListener('click', () => dispatchModalVisibilityState(true));
    if (closeFormModalButton) closeFormModalButton.addEventListener('click', () => dispatchModalVisibilityState(false));

    // Embedded deep multi page composite student profile enrollment tracker bind rule
    const coreAdmissionFormNode = getPortalNodeReference('admissionForm');
    if (coreAdmissionFormNode) {
        coreAdmissionFormNode.addEventListener('submit', executeAdvancedAdmissionDataHarvestingPipeline);
    }
    // Live Helpdesk Chatbot interaction endpoints intercept mappings
    const chatWidgetToggleButton = getPortalNodeReference('chatToggleBtn');
    const chatWidgetMinimizeButton = getPortalNodeReference('chatMinimizeBtn');
    const chatPayloadSendButton = getPortalNodeReference('chatSendBtn');
    const chatInputElementField = getPortalNodeReference('chatQueryInput');

    if (chatWidgetToggleButton) chatWidgetToggleButton.addEventListener('click', toggleChatbotShellInterfaceViewport);
    if (chatWidgetMinimizeButton) chatWidgetMinimizeButton.addEventListener('click', () => toggleChatbotShellInterfaceViewport(false));
    if (chatPayloadSendButton) chatPayloadSendButton.addEventListener('click', dispatchUserChatPayloadToBuffer);
    
    if (chatInputElementField) {
        chatInputElementField.addEventListener('keypress', (event) => {
            if (event.key === 'Enter') dispatchUserChatPayloadToBuffer();
        });
    }
    // Interactive injection skill node creation bindings hook
    const appendSkillActionTrigger = getPortalNodeReference('addSkillBtn');
    if (appendSkillActionTrigger) {
        appendSkillActionTrigger.addEventListener('click', executeSkillRegistrationAppendOperation);
    }
}

// Cryptographic simulation verification logic controller handling key handshakes
function executeSecurityGatewayAuthenticationPipeline(formSubmissionEvent) {
    formSubmissionEvent.preventDefault();
    
    const userHandleInput = getPortalNodeReference('gateUser');
    const passcodeKeyInput = getPortalNodeReference('gatePass');
    
    if (!userHandleInput || !passcodeKeyInput) return;
    const clearedUserHandle = userHandleInput.value.trim();
    const rawPasscodeSecret = passcodeKeyInput.value;

    // Rigid check mechanism validation condition evaluation layer
    if (clearedUserHandle === 'admin' && rawPasscodeSecret === '1234') {
        displaySystemSmartNotification('Authentication Cleared! Token Synchronized Securely.', 'success');
        
        MZG_PORTAL_STATE.isAuthenticated = true;
        MZG_PORTAL_STATE.activeSessionIdentityToken = btoa(`${clearedUserHandle}:${Date.now()}`);

        transitionUIVisibilityStateFromAuthorizationHandshake();
    } else {
        displaySystemSmartNotification('Cryptographic Key Exchange Denied! Unauthorized Entry Signals Detected.', 'error');
        passcodeKeyInput.value = '';
    }
}
// Clean procedural animation execution window processor ruleset
function transitionUIVisibilityStateFromAuthorizationHandshake() {
    const gatewayLockOverlayNode = getPortalNodeReference('authGatekeeper');
    const primaryPlatformMainframeNode = getPortalNodeReference('portalMainframe');

    if (gatewayLockOverlayNode) {
        gatewayLockOverlayNode.style.opacity = '0';
        gatewayLockOverlayNode.style.pointerEvents = 'none';
        setTimeout(() => {
            gatewayLockOverlayNode.style.display = 'none';
        }, 400);
    }

    if (primaryPlatformMainframeNode) {
        primaryPlatformMainframeNode.classList.add('authorized');
        primaryPlatformMainframeNode.style.opacity = '1';
        primaryPlatformMainframeNode.style.pointerEvents = 'auto';
    }
}
// Live Modal Window Dynamic Visibility Manager Routing Layer
function dispatchModalVisibilityState(shouldBeVisible) {
    const registrationFormModalNode = getPortalNodeReference('applyModalNode');
    if (!registrationFormModalNode) return;

    if (shouldBeVisible) {
        registrationFormModalNode.classList.add('visible');
        registrationFormModalNode.setAttribute('aria-hidden', 'false');
        // Auto scroll focus into target operational view parameters grid
        registrationFormModalNode.scrollTop = 0;
    } else {
        registrationFormModalNode.classList.remove('visible');
        registrationFormModalNode.setAttribute('aria-hidden', 'true');
    }
}
// Multi Variable Complex Application Data Harvesting Engine
function executeAdvancedAdmissionDataHarvestingPipeline(formSubmissionEvent) {
    formSubmissionEvent.preventDefault();

    // Map out and validate nested input structures sequentially
    const profileDataFields = {
        fullName: getPortalNodeReference('studentFullName'),
        emailAddress: getPortalNodeReference('studentEmail'),
        contactNumber: getPortalNodeReference('studentContact'),
        qualificationLevel: getPortalNodeReference('studentQualification'),
        targetInstitute: getPortalNodeReference('studentInstitute'),
        eligibilityStatus: getPortalNodeReference('studentEligibility'),
        disabilityConstraint: getPortalNodeReference('studentDisability')
    };
    // Loop through field matrices validating active content instances
    let isDatasetComplianceValid = true;
    for (const dataKey in profileDataFields) {
        const structuralNode = profileDataFields[dataKey];
        if (structuralNode && !structuralNode.value.trim()) {
            structuralNode.style.borderColor = '#ef4444';
            isDatasetComplianceValid = false;
        } else if (structuralNode) {
            structuralNode.style.borderColor = 'rgba(255,255,255,0.12)';
        }
    }

    if (!isDatasetComplianceValid) {
        displaySystemSmartNotification('Data Packet Rejected! Ensure all critical field vectors are allocated.', 'error');
        return;
    }
    // Construct centralized processing record matrix packet payload
    const processedStudentProfileRecordPayload = {
        metaToken: MZG_PORTAL_STATE.activeSessionIdentityToken,
        timestampSignature: new Date().toISOString(),
        demographics: {
            name: profileDataFields.fullName.value.trim(),
            mail: profileDataFields.emailAddress.value.trim(),
            phone: profileDataFields.contactNumber.value.trim()
        },
        academicProfile: {
            credentials: profileDataFields.qualificationLevel.value,
            selectedVenue: profileDataFields.targetInstitute.value,
            eligibilityTag: profileDataFields.eligibilityStatus.value,
            disabilityDeclaration: profileDataFields.disabilityConstraint.value
        },
        skillsInventory: [...MZG_PORTAL_STATE.userInjectedSkillsMatrix]
    };
    console.log("Transmitting Student Registration Matrix Package Layer to Central Cluster Hub...", processedStudentProfileRecordPayload);
    
    // Fire successful completion alert notice smart layout
    displaySystemSmartNotification('Applied Successfully! Student Profile Node Linked To Registry Logs.', 'success');
    
    // Safely execute reset actions sequence across input grids
    getPortalNodeReference('admissionForm').reset();
    clearInteractiveSkillsMatrixInventoryBucket();
    dispatchModalVisibilityState(false);
}
// Interactive dynamic skill allocation subsystem framework engine
function executeSkillRegistrationAppendOperation() {
    const targetSkillInputField = getPortalNodeReference('skillInputRaw');
    if (!targetSkillInputField) return;

    const validatedSkillTokenText = targetSkillInputField.value.trim().replace(/[<>]/g, ""); // Basic sanitize vector
    if (!validatedSkillTokenText) {
        displaySystemSmartNotification('Skill capture terminal input data buffer empty.', 'error');
        return;
    }

    if (MZG_PORTAL_STATE.userInjectedSkillsMatrix.includes(validatedSkillTokenText)) {
        displaySystemSmartNotification('Target technical qualification token already allocated inside local buffer list.', 'error');
        return;
    }
    // Append verified skill entry record into localized states memory
    MZG_PORTAL_STATE.userInjectedSkillsMatrix.push(validatedSkillTokenText);
    targetSkillInputField.value = '';
    
    synchronizeSkillsInventoryUIRenderMatrixView();
}

// Visual sync mapper updating local DOM container grids based on current skill arrays state
function synchronizeSkillsInventoryUIRenderMatrixView() {
    const skillDisplayBadgeContainerNode = getPortalNodeReference('skillsDisplayGridWrapper');
    if (!skillDisplayBadgeContainerNode) return;

    // Wipe down active visual frames
    skillDisplayBadgeContainerNode.innerHTML = '';
    MZG_PORTAL_STATE.userInjectedSkillsMatrix.forEach((skillEntryString, loopIndexReferenceId) => {
        const visualBadgeFrameElement = document.createElement('span');
        visualBadgeFrameElement.className = 'skill-tag-badge';
        visualBadgeFrameElement.style.cssText = `
            display: inline-flex; align-items: center; gap: 8px; background: rgba(6, 182, 212, 0.12);
            border: 1px solid rgba(6, 182, 212, 0.3); padding: 6px 14px; border-radius: 20px;
            font-size: 0.85rem; color: #fff; font-weight: 600; animation: fadeIn 0.3s ease;
        `;
        
        visualBadgeFrameElement.innerHTML = `
            ${skillEntryString}
            <i class="fa-solid fa-circle-xmark" onclick="removeTargetSkillRecordItemIndex(${loopIndexReferenceId})" style="cursor:pointer; color:#ef4444; margin-left:4px; font-size:0.95rem;"></i>
        `;
        
        skillDisplayBadgeContainerNode.appendChild(visualBadgeFrameElement);
    });
}
function removeTargetSkillRecordItemIndex(targetArrayElementIndexId) {
    MZG_PORTAL_STATE.userInjectedSkillsMatrix.splice(targetArrayElementIndexId, 1);
    synchronizeSkillsInventoryUIRenderMatrixView();
}

function clearInteractiveSkillsMatrixInventoryBucket() {
    MZG_PORTAL_STATE.userInjectedSkillsMatrix = [];
    synchronizeSkillsInventoryUIRenderMatrixView();
}

// Helpdesk chatbot view layout expander trigger modifier toggles switch
function toggleChatbotShellInterfaceViewport(forcedStateValue = null) {
    const chatboxShellWindowContainerRef = getPortalNodeReference('chatboxNode');
    if (!chatboxShellWindowContainerRef) return;

    if (forcedStateValue !== null) {
        if (forcedStateValue) chatboxShellWindowContainerRef.classList.add('expanded');
        else chatboxShellWindowContainerRef.classList.remove('expanded');
    } else {
        chatboxShellWindowContainerRef.classList.toggle('expanded');
    }
}
// Dispatches user text inputs down into system logs processing streams
function dispatchUserChatPayloadToBuffer() {
    const rawChatInputField = getPortalNodeReference('chatQueryInput');
    const chatLogsStreamViewport = getPortalNodeReference('chatLogsStream');

    if (!rawChatInputField || !chatLogsStreamViewport) return;
    
    const operationalUserTextQueryString = rawChatInputField.value.trim();
    if (!operationalUserTextQueryString) return;

    // Construct clear sanitization filtering wrappers avoiding DOM injections
    const refinedUserMessageBubbleElement = document.createElement('div');
    refinedUserMessageBubbleElement.className = 'msg-bubble user';
    refinedUserMessageBubbleElement.textContent = operationalUserTextQueryString;
    
    chatLogsStreamViewport.appendChild(refinedUserMessageBubbleElement);
    rawChatInputField.value = '';
    chatLogsStreamViewport.scrollTop = chatLogsStreamViewport.scrollHeight;
    // Delay responses slightly mimicking high speed calculations routing updates
    setTimeout(() => {
        executeContextualBotDecisionAlgorithm(operationalUserTextQueryString.toLowerCase(), chatLogsStreamViewport);
    }, 700);
}

// Advanced context evaluation conditional pipeline routing specific responses back into DOM streams
function executeContextualBotDecisionAlgorithm(normalizedUserQueryMessage, targetStreamOutputViewportRef) {
    const refinedBotResponseBubbleElement = document.createElement('div');
    refinedBotResponseBubbleElement.className = 'msg-bubble bot';

    let definitiveResponsePayloadString = "";
    // Multi variable context matching sequence map blocks
    if (normalizedUserQueryMessage.includes('course') || normalizedUserQueryMessage.includes('admission') || normalizedUserQueryMessage.includes('apply')) {
        definitiveResponsePayloadString = "Digital Muzaffargarh Academy ke technology programs mein admission lene ke liye top right par 'Apply Online' button click karein. Wahan eligibility criteria, disabilities declaration aur qualification options completely configured hain.";
    } else if (normalizedUserQueryMessage.includes('eligibility') || normalizedUserQueryMessage.includes('qualification')) {
        definitiveResponsePayloadString = "Humare systems under-graduate intermediate se lekar master engineering level tak technical tracks provide karte hain. Complete specifications admission panel form node matrix par displayed hain.";
    } else if (normalizedUserQueryMessage.includes('contact') || normalizedUserQueryMessage.includes('office') || normalizedUserQueryMessage.includes('helpline')) {
        definitiveResponsePayloadString = "Aap Digital Muzaffargarh Command HQ se rabta karne ke liye hamari physical operations registry baseline line room, District Secretariat Office, ya emergency hot-line tracking node number 111-MZG-SYS par connect kar sakte hain.";
    } else if (normalizedUserQueryMessage.includes('domicile') || normalizedUserQueryMessage.includes('service') || normalizedUserQueryMessage.includes('verify')) {
        definitiveResponsePayloadString = "Identity ledger processing units verified citizens database servers ke sath sync chal rahe hain. Module data status and records tracks tracking panels par direct lookup kye ja sakte hain.";
    } else {
        definitiveResponsePayloadString = "Digital Muzaffargarh automation router se connect karne ka shukriya. Agar aapka koi technical skill registry issue hai ya profile enrollment block error hai, to hamari operations support ticket queue line support@digitalmuzaffargarh.gov.pk par log dispatch karein.";
    }

    refinedBotResponseBubbleElement.textContent = definitiveResponsePayloadString;
    targetStreamOutputViewportRef.appendChild(refinedBotResponseBubbleElement);
    targetStreamOutputViewportRef.scrollTop = targetStreamOutputViewportRef.scrollHeight;
}
// Floating automated client alert banner manager layer displaying structural responses cleanly
function displaySystemSmartNotification(systemResponseAlertMessageText, loggingSeverityLevelClassTag) {
    const diagnosticBannerOverlayInstance = document.createElement('div');
    diagnosticBannerOverlayInstance.className = `mzg-sys-alert alert-${loggingSeverityLevelClassTag}`;
    
    diagnosticBannerOverlayInstance.style.cssText = `
        position: fixed; top: 30px; left: 50%; transform: translateX(-50%);
        padding: 16px 32px; border-radius: 12px; font-weight: 700; font-size: 0.95rem;
        z-index: 100000; box-shadow: 0 10px 30px rgba(0,0,0,0.5); text-align: center;
        transition: all 0.3s ease; color: #fff; background: ${loggingSeverityLevelClassTag === 'success' ? '#22c55e' : '#ef4444'};
    `;
    
    diagnosticBannerOverlayInstance.textContent = systemResponseAlertMessageText;
    document.body.appendChild(diagnosticBannerOverlayInstance);

    setTimeout(() => {
        diagnosticBannerOverlayInstance.style.opacity = '0';
        setTimeout(() => diagnosticBannerOverlayInstance.remove(), 300);
    }, 4000);
}

// Background asynchronous streaming loops maintaining server metric tracking values modifications
function startAutomatedTelemetryStreamingLoop() {
    setInterval(() => {
        const telemetrySignalValueDisplayTargetRef = getPortalNodeReference('telemetrySignals');
        if (telemetrySignalValueDisplayTargetRef) {
            let activeLogsParsingCacheInteger = parseInt(telemetrySignalValueDisplayTargetRef.textContent.replace(/,/g, ''));
            let dynamicDeviationDriftValue = Math.floor(Math.random() * 15) - 7;
            telemetrySignalValueDisplayTargetRef.textContent = (activeLogsParsingCacheInteger + dynamicDeviationDriftValue).toLocaleString();
        }
    }, 3000);
}
