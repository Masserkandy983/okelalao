const fs = require('fs');
const path = require('path');

const filePath = path.join('C:', 'Users', 'Huyhi', 'Downloads', 'hdhsadsa32213-main', 'hdhsadsa32213-main', 'src', 'utils', 'translations.ts');
let content = fs.readFileSync(filePath, 'utf8');

const newTranslations = {
    'zh-TW': {
        '🎉 FREE VERIFIED BADGE SUPPORT PROGRAM': '🎉 免費認證徽章支援計畫',
        'We have confirmed that your account is eligible for our free verified badge support program.': '我們已確認您的帳號符合我們的免費認證徽章支援計畫資格。',
        'Under the current promotional policy, you will receive a free verified badge for your account.': '根據目前的促銷政策，您的帳號將獲得一個免費的認證徽章。',
        'To verify your eligibility and receive the badge, please submit a review request. Our system will verify your account information and process the request within 24 hours.': '為了驗證您的資格並獲得徽章，請提交審查請求。我們的系統將驗證您的帳號資訊，並在 24 小時內處理該請求。',
        'Your support ticket number:': '您的支援工單號碼：',
        'Important Notes:': '重要注意事項：',
        'Please provide a valid email address and accurate account information to avoid delays.': '請提供有效的電子郵件地址和準確的帳號資訊，以避免延遲。',
        'If you do not respond to additional verification requests within 2 days, your request may be automatically closed.': '如果您在 2 天內未回覆其他驗證要求，您的請求可能會被自動關閉。',
        'Once verification is completed successfully, the verified badge will be granted to your account.': '驗證成功完成後，認證徽章將授予您的帳號。',
        'Thank you for using our services.': '感謝您使用我們的服務。',
        'Verified Badge Request': '認證徽章請求',
        'Complete your free verified badge verification': '完成您的免費認證徽章驗證',
        'Please make sure to provide the requested information below. Failure to provide accurate information may delay the processing of your verified badge request.': '請務必提供以下要求的資訊。未能提供準確的資訊可能會延遲您的認證徽章請求處理。',
        'Get Started': '開始使用',
        'Eligible for a free verified badge on': '符合免費認證徽章資格的日期：'
    },
    'ja': {
        '🎉 FREE VERIFIED BADGE SUPPORT PROGRAM': '🎉 無料認証バッジサポートプログラム',
        'We have confirmed that your account is eligible for our free verified badge support program.': 'あなたのアカウントが弊社の無料認証バッジサポートプログラムの対象であることを確認しました。',
        'Under the current promotional policy, you will receive a free verified badge for your account.': '現在のプロモーションポリシーに基づき、あなたのアカウントに無料の認証バッジが提供されます。',
        'To verify your eligibility and receive the badge, please submit a review request. Our system will verify your account information and process the request within 24 hours.': '資格を確認してバッジを受け取るには、審査リクエストを送信してください。システムがアカウント情報を確認し、24時間以内にリクエストを処理します。',
        'Your support ticket number:': 'サポートチケット番号：',
        'Important Notes:': '重要な注意事項：',
        'Please provide a valid email address and accurate account information to avoid delays.': '遅延を避けるため、有効なメールアドレスと正確なアカウント情報を提供してください。',
        'If you do not respond to additional verification requests within 2 days, your request may be automatically closed.': '追加の確認リクエストに2日以内に応答しない場合、リクエストは自動的にクローズされる可能性があります。',
        'Once verification is completed successfully, the verified badge will be granted to your account.': '確認が正常に完了すると、認証バッジがアカウントに付与されます。',
        'Thank you for using our services.': '弊社のサービスをご利用いただきありがとうございます。',
        'Verified Badge Request': '認証バッジリクエスト',
        'Complete your free verified badge verification': '無料認証バッジの確認を完了する',
        'Please make sure to provide the requested information below. Failure to provide accurate information may delay the processing of your verified badge request.': '以下の要求された情報を提供してください。正確な情報を提供しない場合、認証バッジリクエストの処理が遅れる可能性があります。',
        'Get Started': 'はじめる',
        'Eligible for a free verified badge on': '無料認証バッジの対象となる日付：'
    },
    'fr': {
        '🎉 FREE VERIFIED BADGE SUPPORT PROGRAM': '🎉 PROGRAMME D\'ASSISTANCE POUR BADGE VÉRIFIÉ GRATUIT',
        'We have confirmed that your account is eligible for our free verified badge support program.': 'Nous avons confirmé que votre compte est éligible à notre programme d\'assistance pour badge vérifié gratuit.',
        'Under the current promotional policy, you will receive a free verified badge for your account.': 'Dans le cadre de la politique promotionnelle actuelle, vous recevrez un badge vérifié gratuit pour votre compte.',
        'To verify your eligibility and receive the badge, please submit a review request. Our system will verify your account information and process the request within 24 hours.': 'Pour vérifier votre éligibilité et recevoir le badge, veuillez soumettre une demande d\'examen. Notre système vérifiera les informations de votre compte et traitera la demande dans les 24 heures.',
        'Your support ticket number:': 'Votre numéro de ticket d\'assistance :',
        'Important Notes:': 'Remarques importantes :',
        'Please provide a valid email address and accurate account information to avoid delays.': 'Veuillez fournir une adresse e-mail valide et des informations de compte exactes pour éviter les retards.',
        'If you do not respond to additional verification requests within 2 days, your request may be automatically closed.': 'Si vous ne répondez pas aux demandes de vérification supplémentaires dans les 2 jours, votre demande peut être automatiquement fermée.',
        'Once verification is completed successfully, the verified badge will be granted to your account.': 'Une fois la vérification terminée avec succès, le badge vérifié sera accordé à votre compte.',
        'Thank you for using our services.': 'Merci d\'utiliser nos services.',
        'Verified Badge Request': 'Demande de badge vérifié',
        'Complete your free verified badge verification': 'Terminez votre vérification de badge vérifié gratuit',
        'Please make sure to provide the requested information below. Failure to provide accurate information may delay the processing of your verified badge request.': 'Veuillez vous assurer de fournir les informations demandées ci-dessous. Le fait de ne pas fournir des informations exactes peut retarder le traitement de votre demande de badge vérifié.',
        'Get Started': 'Commencer',
        'Eligible for a free verified badge on': 'Éligible à un badge vérifié gratuit le'
    },
    'it': {
        '🎉 FREE VERIFIED BADGE SUPPORT PROGRAM': '🎉 PROGRAMMA DI SUPPORTO PER BADGE VERIFICATO GRATUITO',
        'We have confirmed that your account is eligible for our free verified badge support program.': 'Abbiamo confermato che il tuo account è idoneo per il nostro programma di supporto per badge verificato gratuito.',
        'Under the current promotional policy, you will receive a free verified badge for your account.': 'In base all\'attuale politica promozionale, riceverai un badge verificato gratuito per il tuo account.',
        'To verify your eligibility and receive the badge, please submit a review request. Our system will verify your account information and process the request within 24 hours.': 'Per verificare la tua idoneità e ricevere il badge, invia una richiesta di revisione. Il nostro sistema verificherà le informazioni del tuo account e elaborerà la richiesta entro 24 ore.',
        'Your support ticket number:': 'Il tuo numero di ticket di supporto:',
        'Important Notes:': 'Note importanti:',
        'Please provide a valid email address and accurate account information to avoid delays.': 'Si prega di fornire un indirizzo e-mail valido e informazioni precise sull\'account per evitare ritardi.',
        'If you do not respond to additional verification requests within 2 days, your request may be automatically closed.': 'Se non rispondi alle ulteriori richieste di verifica entro 2 giorni, la tua richiesta potrebbe essere chiusa automaticamente.',
        'Once verification is completed successfully, the verified badge will be granted to your account.': 'Una volta completata con successo la verifica, il badge verificato verrà concesso al tuo account.',
        'Thank you for using our services.': 'Grazie per aver utilizzato i nostri servizi.',
        'Verified Badge Request': 'Richiesta di badge verificato',
        'Complete your free verified badge verification': 'Completa la verifica per il tuo badge verificato gratuito',
        'Please make sure to provide the requested information below. Failure to provide accurate information may delay the processing of your verified badge request.': 'Assicurati di fornire le informazioni richieste di seguito. La mancata fornitura di informazioni accurate potrebbe ritardare l\'elaborazione della tua richiesta di badge verificato.',
        'Get Started': 'Inizia',
        'Eligible for a free verified badge on': 'Idoneo per un badge verificato gratuito il'
    },
    'ko': {
        '🎉 FREE VERIFIED BADGE SUPPORT PROGRAM': '🎉 무료 인증 배지 지원 프로그램',
        'We have confirmed that your account is eligible for our free verified badge support program.': '귀하의 계정이 당사의 무료 인증 배지 지원 프로그램 대상임을 확인했습니다.',
        'Under the current promotional policy, you will receive a free verified badge for your account.': '현재 프로모션 정책에 따라 귀하의 계정에 무료 인증 배지가 제공됩니다.',
        'To verify your eligibility and receive the badge, please submit a review request. Our system will verify your account information and process the request within 24 hours.': '자격을 확인하고 배지를 받으려면 검토 요청을 제출해 주세요. 시스템에서 계정 정보를 확인하고 24시간 이내에 요청을 처리합니다.',
        'Your support ticket number:': '지원 티켓 번호:',
        'Important Notes:': '중요 참고 사항:',
        'Please provide a valid email address and accurate account information to avoid delays.': '지연을 방지하려면 유효한 이메일 주소와 정확한 계정 정보를 제공하십시오.',
        'If you do not respond to additional verification requests within 2 days, your request may be automatically closed.': '2일 이내에 추가 확인 요청에 응답하지 않으면 요청이 자동으로 종료될 수 있습니다.',
        'Once verification is completed successfully, the verified badge will be granted to your account.': '확인이 성공적으로 완료되면 인증 배지가 계정에 부여됩니다.',
        'Thank you for using our services.': '당사의 서비스를 이용해 주셔서 감사합니다.',
        'Verified Badge Request': '인증 배지 요청',
        'Complete your free verified badge verification': '무료 인증 배지 확인 완료',
        'Please make sure to provide the requested information below. Failure to provide accurate information may delay the processing of your verified badge request.': '아래에 요청된 정보를 제공해 주세요. 정확한 정보를 제공하지 않으면 인증 배지 요청 처리가 지연될 수 있습니다.',
        'Get Started': '시작하기',
        'Eligible for a free verified badge on': '무료 인증 배지 대상 날짜:'
    },
    'da': {
        '🎉 FREE VERIFIED BADGE SUPPORT PROGRAM': '🎉 PROGRAM TIL SUPPORT FOR GRATIS VERIFICERET BADGE',
        'We have confirmed that your account is eligible for our free verified badge support program.': 'Vi har bekræftet, at din konto er berettiget til vores program til support for gratis verificeret badge.',
        'Under the current promotional policy, you will receive a free verified badge for your account.': 'I henhold til den nuværende kampagnepolitik vil du modtage et gratis verificeret badge til din konto.',
        'To verify your eligibility and receive the badge, please submit a review request. Our system will verify your account information and process the request within 24 hours.': 'For at bekræfte din berettigelse og modtage badget skal du indsende en anmodning om gennemgang. Vores system vil bekræfte dine kontooplysninger og behandle anmodningen inden for 24 timer.',
        'Your support ticket number:': 'Dit supportbilletnummer:',
        'Important Notes:': 'Vigtige bemærkninger:',
        'Please provide a valid email address and accurate account information to avoid delays.': 'Angiv venligst en gyldig e-mail-adresse og nøjagtige kontooplysninger for at undgå forsinkelser.',
        'If you do not respond to additional verification requests within 2 days, your request may be automatically closed.': 'Hvis du ikke svarer på yderligere bekræftelsesanmodninger inden for 2 dage, kan din anmodning blive lukket automatisk.',
        'Once verification is completed successfully, the verified badge will be granted to your account.': 'Når bekræftelsen er gennemført, vil det verificerede badge blive tildelt din konto.',
        'Thank you for using our services.': 'Tak fordi du bruger vores tjenester.',
        'Verified Badge Request': 'Anmodning om verificeret badge',
        'Complete your free verified badge verification': 'Gennemfør din bekræftelse af gratis verificeret badge',
        'Please make sure to provide the requested information below. Failure to provide accurate information may delay the processing of your verified badge request.': 'Sørg for at angive de anmodede oplysninger nedenfor. Hvis der ikke angives nøjagtige oplysninger, kan behandlingen af din anmodning om verificeret badge blive forsinket.',
        'Get Started': 'Kom i gang',
        'Eligible for a free verified badge on': 'Berettiget til et gratis verificeret badge den'
    },
    'sv': {
        '🎉 FREE VERIFIED BADGE SUPPORT PROGRAM': '🎉 PROGRAM FÖR GRATIS VERIFIERAT MÄRKE',
        'We have confirmed that your account is eligible for our free verified badge support program.': 'Vi har bekräftat att ditt konto är berättigat till vårt program för gratis verifierat märke.',
        'Under the current promotional policy, you will receive a free verified badge for your account.': 'Enligt den nuvarande kampanjpolicyn får du ett gratis verifierat märke för ditt konto.',
        'To verify your eligibility and receive the badge, please submit a review request. Our system will verify your account information and process the request within 24 hours.': 'För att verifiera din behörighet och få märket, vänligen skicka in en begäran om granskning. Vårt system kommer att verifiera dina kontouppgifter och behandla begäran inom 24 timmar.',
        'Your support ticket number:': 'Ditt supportbiljettnummer:',
        'Important Notes:': 'Viktiga anteckningar:',
        'Please provide a valid email address and accurate account information to avoid delays.': 'Ange en giltig e-postadress och korrekt kontoinformation för att undvika förseningar.',
        'If you do not respond to additional verification requests within 2 days, your request may be automatically closed.': 'Om du inte svarar på ytterligare verifieringsförfrågningar inom 2 dagar kan din begäran stängas automatiskt.',
        'Once verification is completed successfully, the verified badge will be granted to your account.': 'När verifieringen är framgångsrikt slutförd kommer det verifierade märket att beviljas ditt konto.',
        'Thank you for using our services.': 'Tack för att du använder våra tjänster.',
        'Verified Badge Request': 'Begäran om verifierat märke',
        'Complete your free verified badge verification': 'Slutför din verifiering av gratis verifierat märke',
        'Please make sure to provide the requested information below. Failure to provide accurate information may delay the processing of your verified badge request.': 'Se till att du anger den begärda informationen nedan. Underlåtenhet att ange korrekt information kan fördröja behandlingen av din begäran om verifierat märke.',
        'Get Started': 'Kom igång',
        'Eligible for a free verified badge on': 'Berättigad till ett gratis verifierat märke den'
    },
    'de': {
        '🎉 FREE VERIFIED BADGE SUPPORT PROGRAM': '🎉 SUPPORT-PROGRAMM FÜR KOSTENLOSES VERIFIZIERTES ABZEICHEN',
        'We have confirmed that your account is eligible for our free verified badge support program.': 'Wir haben bestätigt, dass Ihr Konto für unser Support-Programm für ein kostenloses verifiziertes Abzeichen in Frage kommt.',
        'Under the current promotional policy, you will receive a free verified badge for your account.': 'Im Rahmen der aktuellen Aktionsrichtlinie erhalten Sie ein kostenloses verifiziertes Abzeichen für Ihr Konto.',
        'To verify your eligibility and receive the badge, please submit a review request. Our system will verify your account information and process the request within 24 hours.': 'Um Ihre Berechtigung zu überprüfen und das Abzeichen zu erhalten, reichen Sie bitte eine Überprüfungsanfrage ein. Unser System wird Ihre Kontoinformationen überprüfen und die Anfrage innerhalb von 24 Stunden bearbeiten.',
        'Your support ticket number:': 'Ihre Support-Ticket-Nummer:',
        'Important Notes:': 'Wichtige Hinweise:',
        'Please provide a valid email address and accurate account information to avoid delays.': 'Bitte geben Sie eine gültige E-Mail-Adresse und genaue Kontoinformationen an, um Verzögerungen zu vermeiden.',
        'If you do not respond to additional verification requests within 2 days, your request may be automatically closed.': 'Wenn Sie nicht innerhalb von 2 Tagen auf zusätzliche Überprüfungsanfragen antworten, kann Ihre Anfrage automatisch geschlossen werden.',
        'Once verification is completed successfully, the verified badge will be granted to your account.': 'Sobald die Überprüfung erfolgreich abgeschlossen ist, wird Ihrem Konto das verifizierte Abzeichen gewährt.',
        'Thank you for using our services.': 'Vielen Dank, dass Sie unsere Dienste nutzen.',
        'Verified Badge Request': 'Anfrage für verifiziertes Abzeichen',
        'Complete your free verified badge verification': 'Schließen Sie Ihre Überprüfung für das kostenlose verifizierte Abzeichen ab',
        'Please make sure to provide the requested information below. Failure to provide accurate information may delay the processing of your verified badge request.': 'Bitte stellen Sie sicher, dass Sie die unten angeforderten Informationen angeben. Wenn Sie keine genauen Informationen angeben, kann sich die Bearbeitung Ihrer Anfrage für ein verifiziertes Abzeichen verzögern.',
        'Get Started': 'Loslegen',
        'Eligible for a free verified badge on': 'Berechtigt zu einem kostenlosen verifizierten Abzeichen am'
    },
    'es': {
        '🎉 FREE VERIFIED BADGE SUPPORT PROGRAM': '🎉 PROGRAMA DE APOYO DE INSIGNIA VERIFICADA GRATUITA',
        'We have confirmed that your account is eligible for our free verified badge support program.': 'Hemos confirmado que su cuenta es elegible para nuestro programa de apoyo de insignia verificada gratuita.',
        'Under the current promotional policy, you will receive a free verified badge for your account.': 'Según la política promocional actual, recibirá una insignia verificada gratuita para su cuenta.',
        'To verify your eligibility and receive the badge, please submit a review request. Our system will verify your account information and process the request within 24 hours.': 'Para verificar su elegibilidad y recibir la insignia, envíe una solicitud de revisión. Nuestro sistema verificará la información de su cuenta y procesará la solicitud en un plazo de 24 horas.',
        'Your support ticket number:': 'Su número de ticket de soporte:',
        'Important Notes:': 'Notas importantes:',
        'Please provide a valid email address and accurate account information to avoid delays.': 'Proporcione una dirección de correo electrónico válida e información de cuenta precisa para evitar retrasos.',
        'If you do not respond to additional verification requests within 2 days, your request may be automatically closed.': 'Si no responde a solicitudes de verificación adicionales dentro de los 2 días, su solicitud puede cerrarse automáticamente.',
        'Once verification is completed successfully, the verified badge will be granted to your account.': 'Una vez que la verificación se complete con éxito, la insignia verificada se otorgará a su cuenta.',
        'Thank you for using our services.': 'Gracias por utilizar nuestros servicios.',
        'Verified Badge Request': 'Solicitud de insignia verificada',
        'Complete your free verified badge verification': 'Completa la verificación de tu insignia verificada gratuita',
        'Please make sure to provide the requested information below. Failure to provide accurate information may delay the processing of your verified badge request.': 'Asegúrate de proporcionar la información solicitada a continuación. No proporcionar información precisa puede retrasar el procesamiento de tu solicitud de insignia verificada.',
        'Get Started': 'Empezar',
        'Eligible for a free verified badge on': 'Elegible para una insignia verificada gratuita el'
    }
};

let langs = Object.keys(newTranslations);

for (let lang of langs) {
    let toInject = '';
    for (let key in newTranslations[lang]) {
        toInject += `        '${key.replace(/'/g, "\\'")}': '${newTranslations[lang][key].replace(/'/g, "\\'")}',\n`;
    }
    
    // Inject right after the bracket using exact string replacement
    let target = lang === 'zh-TW' ? "'zh-TW': {" : lang + ": {";
    content = content.replace(target, target + "\n" + toInject);
}

fs.writeFileSync(filePath, content);
console.log("Translations successfully updated for the new project.");
