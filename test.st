iMainState := 0;
MOV(Di_xmodeSelect AND bDriveAllOn, K1, iMainState);

SET(iMainState = K1 AND DI_xvagonpButton, DO_qvagonLoadingUp);
RST(iMainState = K1 AND NOT DI_xvagonpButton, DO_qvagonLoadingUp);
