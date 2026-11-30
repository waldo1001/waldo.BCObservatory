codeunit 50000 X
{
    var
        A: Integer;
#if not CLEAN27
    [Obsolete('gone', '27.0')]
    procedure Old1() begin end;

    /// <summary>Doc of Old2.</summary>
    [IntegrationEvent(false, false)]
    local procedure OnOld2() begin end;
#endif
#if CLEAN28
    procedure NotShipped() begin end;
#else
    procedure Shipped() begin end;
#endif
#if not CLEAN29
        B: Integer;
#if not CLEAN30
    procedure Nested() begin end;
#endif
#endif

    procedure After() begin end;
#if not CLEAN27
    trigger OnRun() begin end;
#endif
}
table 50001 T
{
    var
        A: Integer;
#if not CLEAN27
    trigger OnInsert() begin end;
#endif
    procedure After() begin end;
}
