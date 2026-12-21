const guides = [
 {id:'wifi',category:'network',icon:'⌁',title:{en:'Wi-Fi connected, no internet',ml:'Wi-Fi കണക്റ്റ് ആയി, ഇന്റർനെറ്റ് ഇല്ല'},summary:{en:'Check whether the issue is with one device, your router, or the internet service.',ml:'പ്രശ്നം ഒരു ഉപകരണത്തിലാണോ, റൂട്ടറിലാണോ, ഇന്റർനെറ്റ് സേവനത്തിലാണോ എന്ന് പരിശോധിക്കുക.'},keywords:'wifi wireless internet connected no access നെറ്റ്‌വർക്ക് ഇന്റർനെറ്റ്',steps:{en:['Check whether other devices can access the internet on the same Wi-Fi.','Turn Wi-Fi off and on on the affected device, then reconnect to the correct network.','Restart the router only if you are allowed to do so; wait until its status lights settle.','On Windows, open Settings → Network & internet → Advanced network settings and run Network troubleshooter if available.','If every device is offline, contact your internet provider or network administrator.'],ml:['അതേ Wi-Fi ഉപയോഗിച്ച് മറ്റ് ഉപകരണങ്ങളിൽ ഇന്റർനെറ്റ് ലഭിക്കുന്നുണ്ടോ പരിശോധിക്കുക.','പ്രശ്നമുള്ള ഉപകരണത്തിൽ Wi-Fi ഓഫ് ചെയ്ത് വീണ്ടും ഓൺ ചെയ്ത് ശരിയായ നെറ്റ്‌വർക്കിലേക്ക് കണക്റ്റ് ചെയ്യുക.','അനുമതിയുണ്ടെങ്കിൽ മാത്രം റൂട്ടർ റീസ്റ്റാർട്ട് ചെയ്യുക; ലൈറ്റുകൾ സ്ഥിരമാകുന്നത് വരെ കാത്തിരിക്കുക.','Windows-ൽ Settings → Network & internet → Advanced network settings തുറന്ന് ലഭ്യമെങ്കിൽ Network troubleshooter പ്രവർത്തിപ്പിക്കുക.','എല്ലാ ഉപകരണങ്ങളിലും ഇന്റർനെറ്റ് ഇല്ലെങ്കിൽ ISP-യെയോ നെറ്റ്‌വർക്ക് അഡ്മിനിസ്ട്രേറ്ററെയോ ബന്ധപ്പെടുക.']}},
 {id:'dns',category:'network',icon:'⌘',title:{en:'DNS name resolution problem',ml:'DNS നെയിം റെസല്യൂഷൻ പ്രശ്നം'},summary:{en:'Use basic checks to identify whether a domain name is failing to resolve.',ml:'ഒരു ഡൊമെയ്ൻ നെയിം IP വിലാസത്തിലേക്ക് മാറാത്തതാണോ എന്ന് അടിസ്ഥാന പരിശോധനകളിലൂടെ കണ്ടെത്തുക.'},keywords:'dns domain name resolution nslookup ipconfig flushdns ഡിഎൻഎസ്',steps:{en:['Confirm that the device has a working network connection.','Open Command Prompt and run: nslookup example.com','If lookup fails, compare with another device on the same network.','On a personal Windows PC, you can run ipconfig /flushdns in Command Prompt. On managed devices, follow your IT policy.','If only one domain fails, report the domain name and the nslookup result to your administrator.'],ml:['ഉപകരണത്തിൽ നെറ്റ്‌വർക്ക് കണക്ഷൻ പ്രവർത്തിക്കുന്നുണ്ടെന്ന് ഉറപ്പാക്കുക.','Command Prompt തുറന്ന് nslookup example.com പ്രവർത്തിപ്പിക്കുക.','Lookup പരാജയപ്പെട്ടാൽ അതേ നെറ്റ്‌വർക്കിലുള്ള മറ്റൊരു ഉപകരണവുമായി താരതമ്യം ചെയ്യുക.','സ്വകാര്യ Windows PC-യിൽ Command Prompt വഴി ipconfig /flushdns പ്രവർത്തിപ്പിക്കാം. സ്ഥാപന ഉപകരണങ്ങളിൽ IT നയം പാലിക്കുക.','ഒരു ഡൊമെയ്ൻ മാത്രം പരാജയപ്പെടുന്നുവെങ്കിൽ ഡൊമെയ്ൻ നെയിമും nslookup ഫലവും അഡ്മിനിസ്ട്രേറ്ററെ അറിയിക്കുക.']}},
 {id:'slowpc',category:'windows',icon:'▣',title:{en:'Slow Windows computer',ml:'Windows കമ്പ്യൂട്ടർ സ്ലോ ആണ്'},summary:{en:'Start with low-risk checks before changing system settings.',ml:'സിസ്റ്റം സെറ്റിംഗുകൾ മാറ്റുന്നതിന് മുമ്പ് സുരക്ഷിതമായ അടിസ്ഥാന പരിശോധനകൾ നടത്തുക.'},keywords:'slow pc computer windows performance hang lag സ്ലോ',steps:{en:['Save your work and restart the computer if it has been running for a long time.','Open Task Manager with Ctrl + Shift + Esc and check whether CPU, Memory, or Disk usage stays unusually high.','Close only applications you recognize and are not using. Do not end unfamiliar system processes.','Check available storage in Settings → System → Storage. Avoid deleting files you do not recognize.','Install approved Windows updates and contact IT support if the slowdown continues.'],ml:['നിങ്ങളുടെ ജോലി സേവ് ചെയ്ത് കമ്പ്യൂട്ടർ ഏറെ നേരമായി പ്രവർത്തിക്കുന്നുണ്ടെങ്കിൽ റീസ്റ്റാർട്ട് ചെയ്യുക.','Ctrl + Shift + Esc ഉപയോഗിച്ച് Task Manager തുറന്ന് CPU, Memory, Disk ഉപയോഗം അസാധാരണമായി ഉയർന്നിട്ടുണ്ടോ നോക്കുക.','നിങ്ങൾക്ക് അറിയാവുന്നതും ഉപയോഗിക്കാത്തതുമായ ആപ്പുകൾ മാത്രം അടയ്ക്കുക. അറിയാത്ത system process അവസാനിപ്പിക്കരുത്.','Settings → System → Storage വഴി ലഭ്യമായ സ്റ്റോറേജ് പരിശോധിക്കുക. അറിയാത്ത ഫയലുകൾ ഡിലീറ്റ് ചെയ്യരുത്.','അംഗീകരിച്ച Windows updates ഇൻസ്റ്റാൾ ചെയ്യുക. പ്രശ്നം തുടരുകയാണെങ്കിൽ IT support-നെ ബന്ധപ്പെടുക.']}},
 {id:'ip',category:'network',icon:'⇄',title:{en:'Check IP address and gateway',ml:'IP വിലാസവും ഗേറ്റ്‌വേയും പരിശോധിക്കുക'},summary:{en:'Find the network details assigned to your Windows device.',ml:'Windows ഉപകരണത്തിന് നൽകിയിരിക്കുന്ന നെറ്റ്‌വർക്ക് വിവരങ്ങൾ കണ്ടെത്തുക.'},keywords:'ip address gateway dhcp ipconfig tcp ip അഡ്രസ്',steps:{en:['Press Windows + R, type cmd, and press Enter.','Run: ipconfig /all','Find the active adapter and note its IPv4 Address, Subnet Mask, Default Gateway, and DNS Servers.','If the address begins with 169.254, the device may not have received an address from DHCP.','Do not change static IP settings on a work network without administrator guidance.'],ml:['Windows + R അമർത്തി cmd ടൈപ്പ് ചെയ്ത് Enter അമർത്തുക.','ipconfig /all പ്രവർത്തിപ്പിക്കുക.','പ്രവർത്തിക്കുന്ന adapter കണ്ടെത്തി IPv4 Address, Subnet Mask, Default Gateway, DNS Servers എന്നിവ ശ്രദ്ധിക്കുക.','IP വിലാസം 169.254-ൽ തുടങ്ങുന്നുവെങ്കിൽ DHCP വഴി വിലാസം ലഭിക്കാത്തതാകാം.','അഡ്മിനിസ്ട്രേറ്ററുടെ നിർദേശമില്ലാതെ ഓഫീസ് നെറ്റ്‌വർക്കിലെ static IP മാറ്റരുത്.']}},
 {id:'printer',category:'hardware',icon:'▤',title:{en:'Printer not printing',ml:'പ്രിന്ററിൽ പ്രിന്റ് വരുന്നില്ല'},summary:{en:'Check power, connectivity, queue, and the selected printer.',ml:'പവർ, കണക്ഷൻ, പ്രിന്റ് ക്യൂ, തിരഞ്ഞെടുത്ത പ്രിന്റർ എന്നിവ പരിശോധിക്കുക.'},keywords:'printer print queue paper usb wireless പ്രിന്റർ',steps:{en:['Check that the printer is powered on and shows no paper or ink/toner warning.','Confirm the USB or Wi-Fi connection and make sure your computer is on the correct network.','In Windows, open Settings → Bluetooth & devices → Printers & scanners and select the intended printer.','Open the print queue and clear only jobs you recognize; then try a test page.','If the printer is shared by an office, contact the printer or IT administrator before changing its configuration.'],ml:['പ്രിന്റർ ഓൺ ആണെന്നും പേപ്പർ അല്ലെങ്കിൽ മഷി/ടോണർ മുന്നറിയിപ്പ് ഇല്ലെന്നും ഉറപ്പാക്കുക.','USB അല്ലെങ്കിൽ Wi-Fi കണക്ഷൻ പരിശോധിക്കുക; കമ്പ്യൂട്ടർ ശരിയായ നെറ്റ്‌വർക്കിലാണെന്ന് ഉറപ്പാക്കുക.','Windows-ൽ Settings → Bluetooth & devices → Printers & scanners തുറന്ന് ശരിയായ പ്രിന്റർ തിരഞ്ഞെടുക്കുക.','Print queue തുറന്ന് നിങ്ങൾക്ക് തിരിച്ചറിയാവുന്ന ജോലികൾ മാത്രം നീക്കി test page പ്രിന്റ് ചെയ്യുക.','ഓഫീസിൽ പങ്കിട്ടുപയോഗിക്കുന്ന പ്രിന്ററാണെങ്കിൽ കോൺഫിഗറേഷൻ മാറ്റുന്നതിന് മുമ്പ് IT ടീമിനെ ബന്ധപ്പെടുക.']}},
 {id:'account',category:'windows',icon:'◎',title:{en:'Windows account sign-in issue',ml:'Windows അക്കൗണ്ടിൽ സൈൻ ഇൻ ചെയ്യാൻ കഴിയുന്നില്ല'},summary:{en:'Check keyboard, account type, and approved password recovery options.',ml:'കീബോർഡ്, അക്കൗണ്ട് തരം, അംഗീകരിച്ച പാസ്‌വേഡ് വീണ്ടെടുക്കൽ മാർഗങ്ങൾ പരിശോധിക്കുക.'},keywords:'password login sign in account locked windows അക്കൗണ്ട് പാസ്‌വേഡ്',steps:{en:['Check Caps Lock, Num Lock, keyboard layout, and whether the device has network access.','Confirm that you are using the correct work or personal account.','For a personal Microsoft account, use Microsoft’s official account recovery page.','For a company or school account, contact your IT administrator for an approved password reset or unlock.','Never share your password or one-time verification code with anyone.'],ml:['Caps Lock, Num Lock, keyboard layout, ഉപകരണത്തിന്റെ നെറ്റ്‌വർക്ക് കണക്ഷൻ എന്നിവ പരിശോധിക്കുക.','ശരിയായ work അല്ലെങ്കിൽ personal account ആണോ ഉപയോഗിക്കുന്നതെന്ന് ഉറപ്പാക്കുക.','സ്വകാര്യ Microsoft അക്കൗണ്ടാണെങ്കിൽ Microsoft-ന്റെ ഔദ്യോഗിക account recovery പേജ് ഉപയോഗിക്കുക.','കമ്പനി അല്ലെങ്കിൽ സ്കൂൾ അക്കൗണ്ടാണെങ്കിൽ അംഗീകരിച്ച password reset അല്ലെങ്കിൽ unlock നടപടിക്ക് IT അഡ്മിനിസ്ട്രേറ്ററെ ബന്ധപ്പെടുക.','നിങ്ങളുടെ പാസ്‌വേഡോ ഒറ്റത്തവണ verification code-ഓ ആരുമായും പങ്കിടരുത്.']}},
 {id:'dhcp',category:'network',icon:'⇄',title:{en:'DHCP address not assigned',ml:'DHCP വഴി IP വിലാസം ലഭിക്കുന്നില്ല'},summary:{en:'Check whether Windows received a valid address from the network DHCP service.',ml:'നെറ്റ്‌വർക്ക് DHCP സേവനത്തിൽ നിന്ന് Windows-ന് ശരിയായ IP വിലാസം ലഭിച്ചിട്ടുണ്ടോ പരിശോധിക്കുക.'},keywords:'dhcp ip address 169.254 apipa renew release ഡിഎച്ച്സിപി',steps:{en:['Open Command Prompt and run: ipconfig /all.','Find the active adapter and check whether IPv4 begins with 169.254.','Check that Wi-Fi or Ethernet is connected to the intended network.','On a personal device, you may try ipconfig /renew. On a managed work device, follow your IT policy first.','If the issue continues, give your IT team the adapter name and ipconfig output, removing any sensitive details.'],ml:['Command Prompt തുറന്ന് ipconfig /all പ്രവർത്തിപ്പിക്കുക.','പ്രവർത്തിക്കുന്ന adapter കണ്ടെത്തി IPv4 വിലാസം 169.254-ൽ തുടങ്ങുന്നുണ്ടോ പരിശോധിക്കുക.','Wi-Fi അല്ലെങ്കിൽ Ethernet ശരിയായ നെറ്റ്‌വർക്കിൽ കണക്റ്റ് ചെയ്തിട്ടുണ്ടെന്ന് ഉറപ്പാക്കുക.','സ്വകാര്യ ഉപകരണത്തിൽ ipconfig /renew പരീക്ഷിക്കാം. ഓഫീസ് ഉപകരണത്തിൽ ആദ്യം IT നയം പാലിക്കുക.','പ്രശ്നം തുടരുകയാണെങ്കിൽ സ്വകാര്യ വിവരങ്ങൾ നീക്കംചെയ്ത് adapter പേരും ipconfig ഫലവും IT ടീമിനെ അറിയിക്കുക.']}},
 {id:'outlook',category:'support',icon:'✉',title:{en:'Outlook email not syncing',ml:'Outlook ഇമെയിൽ അപ്‌ഡേറ്റ് ആകുന്നില്ല'},summary:{en:'Check connectivity, Outlook status, and mailbox availability before changing account settings.',ml:'അക്കൗണ്ട് സെറ്റിംഗുകൾ മാറ്റുന്നതിന് മുമ്പ് കണക്ഷൻ, Outlook നില, മെയിൽബോക്സ് ലഭ്യത എന്നിവ പരിശോധിക്കുക.'},keywords:'outlook email mail sync microsoft 365 office 365 inbox send receive',steps:{en:['Check that the device has internet access and that Outlook is not in Work Offline mode.','Use Outlook on the web, if available, to see whether new messages appear there.','Restart Outlook and check for any service or sign-in prompts.','Check Microsoft 365 service health through your organization’s approved status page, or ask IT support.','Do not remove the account or delete local data unless your IT team recommends it.'],ml:['ഉപകരണത്തിൽ ഇന്റർനെറ്റ് ഉണ്ടെന്നും Outlook Work Offline മോഡിലല്ലെന്നും പരിശോധിക്കുക.','ലഭ്യമെങ്കിൽ Outlook on the web തുറന്ന് പുതിയ സന്ദേശങ്ങൾ അവിടെ വരുന്നുണ്ടോ നോക്കുക.','Outlook റീസ്റ്റാർട്ട് ചെയ്ത് service അല്ലെങ്കിൽ sign-in അറിയിപ്പുകൾ പരിശോധിക്കുക.','സ്ഥാപനം അംഗീകരിച്ച status page വഴി Microsoft 365 സേവന നില പരിശോധിക്കുക, അല്ലെങ്കിൽ IT support-നെ ചോദിക്കുക.','IT ടീമിന്റെ നിർദേശമില്ലാതെ അക്കൗണ്ട് നീക്കുകയോ local data ഡിലീറ്റ് ചെയ്യുകയോ ചെയ്യരുത്.']}},
 {id:'ad-password',category:'support',icon:'◎',title:{en:'Active Directory account locked',ml:'Active Directory അക്കൗണ്ട് ലോക്ക് ആയി'},summary:{en:'Understand safe checks for a locked domain account; an authorized administrator must perform the unlock.',ml:'ലോക്ക് ചെയ്ത domain അക്കൗണ്ടിനുള്ള സുരക്ഷിത പരിശോധനകൾ മനസ്സിലാക്കുക. അനുമതിയുള്ള അഡ്മിനിസ്ട്രേറ്റർ മാത്രമേ unlock ചെയ്യാവൂ.'},keywords:'active directory ad account locked unlock password domain user',steps:{en:['Confirm the exact sign-in message and note when the issue started.','Check Caps Lock, keyboard layout, and whether another device is repeatedly trying an old password.','Stop retrying passwords if the account is locked; repeated attempts may extend the lockout.','Contact your organization’s authorized IT administrator and request an account unlock.','Never share your password, MFA code, or recovery codes with anyone.'],ml:['സൈൻ ഇൻ ചെയ്യുമ്പോൾ കാണുന്ന കൃത്യമായ സന്ദേശവും പ്രശ്നം തുടങ്ങിയ സമയവും കുറിക്കുക.','Caps Lock, keyboard layout, പഴയ പാസ്‌വേഡ് ഉപയോഗിച്ച് മറ്റൊരു ഉപകരണം ശ്രമിക്കുന്നുണ്ടോ എന്നിവ പരിശോധിക്കുക.','അക്കൗണ്ട് ലോക്ക് ആയാൽ വീണ്ടും വീണ്ടും പാസ്‌വേഡ് ശ്രമിക്കരുത്; lockout നീളാം.','അക്കൗണ്ട് unlock ചെയ്യാൻ സ്ഥാപനത്തിലെ അനുമതിയുള്ള IT അഡ്മിനിസ്ട്രേറ്ററെ ബന്ധപ്പെടുക.','പാസ്‌വേഡ്, MFA code, recovery code എന്നിവ ആരുമായും പങ്കിടരുത്.']}},
 {id:'m365-signin',category:'support',icon:'▣',title:{en:'Microsoft 365 sign-in problem',ml:'Microsoft 365-ൽ സൈൻ ഇൻ ചെയ്യാൻ കഴിയുന്നില്ല'},summary:{en:'Check account identity, service availability, and approved multi-factor authentication steps.',ml:'അക്കൗണ്ട് വിവരങ്ങൾ, സേവന ലഭ്യത, അംഗീകരിച്ച multi-factor authentication നടപടികൾ പരിശോധിക്കുക.'},keywords:'microsoft 365 office login sign in mfa authenticator teams',steps:{en:['Confirm that you are using the correct work or school account.','Check your device date, time, and internet connection.','Complete the MFA prompt only if you initiated the sign-in yourself.','Try the organization-approved Microsoft 365 sign-in page in a private browser window.','If access is blocked or MFA is unavailable, contact your IT administrator. Never approve an unexpected MFA request.'],ml:['ശരിയായ work അല്ലെങ്കിൽ school account ആണോ ഉപയോഗിക്കുന്നതെന്ന് ഉറപ്പാക്കുക.','ഉപകരണത്തിലെ date, time, internet connection എന്നിവ പരിശോധിക്കുക.','നിങ്ങൾ തന്നെയാണ് sign-in ആരംഭിച്ചതെങ്കിൽ മാത്രം MFA prompt അംഗീകരിക്കുക.','സ്വകാര്യ browser window-യിൽ സ്ഥാപനത്തിന്റെ അംഗീകരിച്ച Microsoft 365 sign-in page പരീക്ഷിക്കുക.','Access തടയപ്പെട്ടാൽ അല്ലെങ്കിൽ MFA ലഭ്യമല്ലെങ്കിൽ IT അഡ്മിനിസ്ട്രേറ്ററെ ബന്ധപ്പെടുക. പ്രതീക്ഷിക്കാത്ത MFA request അംഗീകരിക്കരുത്.']}}

];
const translations = {
 en:{offline:'Knowledge base mode',headline:'Let\'s solve your<br><span>IT problem.</span>',intro:'Choose a topic or describe the issue. FRIDAY will guide you through safe, practical troubleshooting steps.',search:'Search',searchHint:'Try: slow computer, DNS error, Wi-Fi, printer',browse:'BROWSE KNOWLEDGE',topics:'Troubleshooting topics',allTopics:'All topics',allDesc:'Browse every guide',windows:'Windows',windowsDesc:'PC and system issues',network:'Networking',networkDesc:'Wi-Fi, DNS and DHCP',hardware:'Hardware',hardwareDesc:'Printers and devices',support:'IT Support',supportDesc:'Accounts and productivity',stepGuides:'STEP-BY-STEP HELP',popularGuides:'Helpful guides',showAll:'Show all',noResults:'No matching guides',tryDifferent:'Try another search term or choose a different topic.',safetyTitle:'Troubleshooting safely',safetyText:'FRIDAY provides general guidance, not a live diagnosis. Back up important data and check with your IT administrator before changing company devices, permissions, or network settings.',footer:'Open source · Built for learning and practical IT support',recommendedSteps:'Recommended steps',stillIssue:'Still having the issue?',escalate:'Record any error message and contact your IT support team. Avoid sharing passwords or sensitive information.'},
 ml:{offline:'അറിവ് ശേഖരണ മോഡ്',headline:'നിങ്ങളുടെ <span>IT പ്രശ്നം</span><br>പരിഹരിക്കാം.',intro:'ഒരു വിഷയം തിരഞ്ഞെടുക്കുക അല്ലെങ്കിൽ പ്രശ്നം വിവരിക്കുക. സുരക്ഷിതമായ troubleshooting ഘട്ടങ്ങൾ FRIDAY നിർദേശിക്കും.',search:'തിരയുക',searchHint:'ഉദാഹരണം: സ്ലോ കമ്പ്യൂട്ടർ, DNS പിശക്, Wi-Fi, പ്രിന്റർ',browse:'അറിവുകൾ തിരയുക',topics:'ട്രബിൾഷൂട്ടിംഗ് വിഷയങ്ങൾ',allTopics:'എല്ലാ വിഷയങ്ങളും',allDesc:'എല്ലാ ഗൈഡുകളും കാണുക',windows:'Windows',windowsDesc:'PC, സിസ്റ്റം പ്രശ്നങ്ങൾ',network:'നെറ്റ്‌വർക്കിംഗ്',networkDesc:'Wi-Fi, DNS, DHCP',hardware:'ഹാർഡ്‌വെയർ',hardwareDesc:'പ്രിന്റർ, ഉപകരണങ്ങൾ',support:'IT പിന്തുണ',supportDesc:'അക്കൗണ്ടുകളും ഉൽപ്പാദനക്ഷമതയും',stepGuides:'ഘട്ടം ഘട്ടമായുള്ള സഹായം',popularGuides:'ഉപയോഗപ്രദമായ ഗൈഡുകൾ',showAll:'എല്ലാം കാണുക',noResults:'ഗൈഡുകൾ കണ്ടെത്തിയില്ല',tryDifferent:'മറ്റൊരു വാക്ക് തിരയുക അല്ലെങ്കിൽ മറ്റൊരു വിഷയം തിരഞ്ഞെടുക്കുക.',safetyTitle:'സുരക്ഷിതമായ ട്രബിൾഷൂട്ടിംഗ്',safetyText:'FRIDAY പൊതുവായ മാർഗനിർദേശമാണ് നൽകുന്നത്; തത്സമയ പരിശോധനയല്ല. പ്രധാനപ്പെട്ട ഡാറ്റ ബാക്കപ്പ് ചെയ്യുക. ഓഫീസ് ഉപകരണങ്ങൾ, അനുമതികൾ, നെറ്റ്‌വർക്ക് സെറ്റിംഗുകൾ എന്നിവ മാറ്റുന്നതിന് മുമ്പ് IT അഡ്മിനിസ്ട്രേറ്ററോട് ചോദിക്കുക.',footer:'ഓപ്പൺ സോഴ്‌സ് · പഠനത്തിനും IT പിന്തുണയ്ക്കുമായി',recommendedSteps:'ശുപാർശ ചെയ്യുന്ന ഘട്ടങ്ങൾ',stillIssue:'പ്രശ്നം ഇപ്പോഴും തുടരുന്നുണ്ടോ?',escalate:'പിശക് സന്ദേശം രേഖപ്പെടുത്തി IT support ടീമിനെ ബന്ധപ്പെടുക. പാസ്‌വേഡുകളോ സ്വകാര്യ വിവരങ്ങളോ പങ്കിടരുത്.'}
};
let language='en';let category='all';let query='';
const $=id=>document.getElementById(id);
function t(key){return translations[language][key]||translations.en[key]||key}
function renderText(){document.querySelectorAll('[data-i18n]').forEach(el=>{const key=el.dataset.i18n;el.innerHTML=t(key)});$('languageToggle').textContent=language==='en'?'മലയാളം':'English';$('searchInput').placeholder=language==='en'?'e.g. Wi-Fi connected but no internet':'ഉദാ: Wi-Fi കണക്റ്റ് ആയി, ഇന്റർനെറ്റ് ഇല്ല';document.documentElement.lang=language}
function normalizeText(value){return String(value||'').normalize('NFKC').toLocaleLowerCase().replace(/[\s\u200b]+/g,' ').trim()}
function filteredGuides(){const term=normalizeText(query);return guides.filter(g=>(category==='all'||g.category===category)&&(!term||normalizeText([g.title.en,g.title.ml,g.summary.en,g.summary.ml,g.keywords].join(' ')).includes(term)))}
function renderGuides(){const items=filteredGuides();$('guideList').innerHTML='';$('resultCount').textContent=`${items.length} ${language==='en'?'guides':'ഗൈഡുകൾ'}`;$('emptyState').hidden=items.length!==0;items.forEach(g=>{const button=document.createElement('button');button.type='button';button.className='guide-card';button.innerHTML=`<span class="guide-symbol" aria-hidden="true">${g.icon}</span><span class="guide-copy"><strong></strong><small></small></span><span class="guide-arrow" aria-hidden="true">↗</span>`;button.querySelector('strong').textContent=g.title[language];button.querySelector('small').textContent=g.summary[language];button.addEventListener('click',()=>openGuide(g));$('guideList').appendChild(button)})}
function setCategory(value){category=value;document.querySelectorAll('.topic-card').forEach(card=>{const active=card.dataset.category===value;card.classList.toggle('active',active);card.setAttribute('aria-pressed',String(active))});renderGuides()}
let lastFocusedElement=null;
function openGuide(g){lastFocusedElement=document.activeElement;$('dialogCategory').textContent=g.category.toUpperCase();$('dialogTitle').textContent=g.title[language];$('dialogSummary').textContent=g.summary[language];$('dialogSteps').innerHTML='';g.steps[language].forEach(step=>{const li=document.createElement('li');li.textContent=step;$('dialogSteps').appendChild(li)});$('guideDialog').showModal();$('closeDialog').focus()}
document.querySelectorAll('.topic-card').forEach(card=>card.addEventListener('click',()=>setCategory(card.dataset.category)));
$('searchForm').addEventListener('submit',e=>{e.preventDefault();query=$('searchInput').value.trim();setCategory('all');$('guideList').scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'})}); 
$('searchInput').addEventListener('input',e=>{query=e.target.value.trim();renderGuides()});
$('resetFilter').addEventListener('click',()=>{$('searchInput').value='';query='';setCategory('all')});
$('languageToggle').addEventListener('click',()=>{language=language==='en'?'ml':'en';renderText();renderGuides()});
$('closeDialog').addEventListener('click',()=>$('guideDialog').close());
$('guideDialog').addEventListener('close',()=>{if(lastFocusedElement&&typeof lastFocusedElement.focus==='function')lastFocusedElement.focus()});
$('guideDialog').addEventListener('click',e=>{if(e.target===$('guideDialog'))$('guideDialog').close()});
renderText();renderGuides();

// ===== FRIDAY AI CONNECTION =====


document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("fridayChatForm");
  const input = document.getElementById("fridayInput");
  const messages = document.getElementById("fridayMessages");
  const sendButton = document.getElementById("fridaySend");

  if (!form || !input || !messages || !sendButton) {
    console.error("FRIDAY chat elements not found.");
    return;
  }

  const API_URL =
    "https://friday-it-support-api.stebinsahi16.workers.dev";

  function addMessage(text, type) {
    const message = document.createElement("div");
    message.className = "friday-message " + type;
    message.textContent = text;
    messages.appendChild(message);
    messages.scrollTop = messages.scrollHeight;
    return message;
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const question = input.value.trim();

    if (!question || sendButton.disabled) return;

    addMessage(question, "user");
    input.value = "";

    sendButton.disabled = true;
    sendButton.textContent = "Thinking...";

    const loading = addMessage("FRIDAY is thinking...", "bot");

    try {
      const selectedLanguage =
        typeof language !== "undefined" && language === "ml"
          ? "Malayalam"
          : "English";

      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          question:
            "Reply in " + selectedLanguage +
            ". You are FRIDAY, a helpful IT support assistant. " +
            "Give clear, safe, step-by-step technical guidance. " +
            "User question: " + question
        })
      });

      if (!response.ok) {
        let errorMessage = "Request failed.";

        try {
          const errorData = await response.json();
          errorMessage = errorData.error || errorMessage;
        } catch (_) {}

        throw new Error(errorMessage);
      }

      if (!response.body) {
        throw new Error("Streaming response unavailable.");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();

      let buffer = "";
      let answer = "";

      function processEvent(eventData) {
        const dataLine = eventData
          .split(/\r?\n/)
          .find(line => line.startsWith("data:"));

        if (!dataLine) return;

        const jsonText = dataLine.slice(5).trim();

        if (!jsonText || jsonText === "[DONE]") return;

        const chunk = JSON.parse(jsonText);

        if (chunk.error) {
          throw new Error(
            chunk.error.message || "Gemini stream error."
          );
        }

        const text =
          chunk.candidates?.[0]?.content?.parts
            ?.map(part => part.text || "")
            .join("") || "";

        if (text) {
          answer += text;
          loading.textContent = answer;
          messages.scrollTop = messages.scrollHeight;
        }
      }

      loading.textContent = "";

      while (true) {
        const { value, done } = await reader.read();

        if (done) break;

        buffer += decoder.decode(value, { stream: true });

        const events = buffer.split(/\r?\n\r?\n/);
        buffer = events.pop() || "";

        for (const eventData of events) {
          processEvent(eventData);
        }
      }

      buffer += decoder.decode();

      if (buffer.trim()) {
        processEvent(buffer);
      }

      if (!answer) {
        loading.textContent =
          "FRIDAY returned an empty response.";
      }

    } catch (error) {
      console.error("FRIDAY AI error:", error);
      loading.textContent = "FRIDAY error: " + error.message;

    } finally {
      sendButton.disabled = false;
      sendButton.textContent = "Send";
      input.focus();
    }
  });

  console.log("FRIDAY chat initialized successfully.");
});
