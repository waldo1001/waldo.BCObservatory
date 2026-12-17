codeunit 132940 "External Doc. No. Tests-Sales"
{
    Subtype = Test;
    TestPermissions = Disabled;

    [Test]
    [HandlerFunctions('RecallNotificationHandler,SendNotificationHandler')]
    procedure ExternalDocNoNotificationForInvoice()
    begin
    end;

    [Test]
    [HandlerFunctions('RecallNotificationHandler')]
    [HandlerFunctions('SendNotificationHandler')]
    procedure ExternalDocNoNotificationForOrder()
    begin
    end;

    [Test]
    procedure PlainTest()
    begin
    end;

    local procedure Initialize()
    begin
    end;

    [SendNotificationHandler]
    procedure SendNotificationHandler(var TheNotification: Notification): Boolean
    begin
    end;

    [RecallNotificationHandler]
    procedure RecallNotificationHandler(var TheNotification: Notification): Boolean
    begin
    end;
}
